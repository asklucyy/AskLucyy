require("dotenv").config();

const express = require("express");
const cors = require("cors");
const axios = require("axios");
const NodeCache = require("node-cache");
const rateLimit = require("express-rate-limit");
const locations = require("./locations");

const app = express();
const PORT = process.env.PORT || 3001;
const GOOGLE_PLACES_API_KEY = process.env.GOOGLE_PLACES_API_KEY;
const PLACES_API_BASE_URL = 'https://places.googleapis.com/v1/places';

app.use(cors());
app.use(express.json());

const cache = new NodeCache({ stdTTL: 300 }); // 5 minutes

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: {
    error: "Too many requests. Please wait a moment and try again.",
  },
});

app.use("/api", limiter);

// Helper functions
function buildQuery({ locationName, cuisine, dietaryPreference }) {
  if (dietaryPreference && dietaryPreference !== "Down for anything") {
    return `${dietaryPreference} ${cuisine} restaurant in ${locationName}, Perth WA`;
  }
  return `${cuisine} restaurant in ${locationName}, Perth WA`;
}

function toRadians(value) {
  return (value * Math.PI) / 180;
}

function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

app.get("/", (req, res) => {
  res.send("Ask Lucyy backend is running");
});

/**
 * POST /api/search-restaurants
 * 
 * Search for restaurants using Google Places Text Search API
 * 
 * Body:
 * - location: string (Perth CBD, West Perth, East Perth, Northbridge)
 * - cuisine: string (e.g., "Japanese", "Italian")
 * - dietaryPreference: string (optional, e.g., "Vegan", "Halal")
 */
app.post('/api/search-restaurants', async (req, res) => {
  try {
    const { locationId, cuisine, dietaryPreference } = req.body;

    // Validate required fields
    if (!locationId || !cuisine) {
      return res.status(400).json({ 
        error: 'locationId and cuisine are required' 
      });
    }

    // Get location data by ID
    const selectedLocation = locations.find(loc => loc.id === locationId);
    if (!selectedLocation) {
      return res.status(400).json({ 
        error: 'Invalid location selected' 
      });
    }

    // Build search query
    const query = buildQuery({
      locationName: selectedLocation.name,
      cuisine,
      dietaryPreference
    });

    // Check cache
    const cacheKey = `search:${locationId}:${cuisine}:${dietaryPreference || 'none'}`;
    const cachedResult = cache.get(cacheKey);
    if (cachedResult) {
      console.log('Cache hit:', cacheKey);
      return res.json(cachedResult);
    }

    console.log('Searching Google Places:', query);

    // Call Google Places Text Search API
    const response = await axios.post(
      `${PLACES_API_BASE_URL}:searchText`,
      {
        textQuery: query,
        languageCode: 'en'
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': GOOGLE_PLACES_API_KEY,
          'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.location,places.primaryType,places.types,places.websiteUri,places.editorialSummary'
        }
      }
    );

    const places = response.data.places || [];

    // Process results - add distance calculation and filter by dietary preference
    const simplifiedResults = places.map(place => {
      const placeLat = place.location?.latitude;
      const placeLng = place.location?.longitude;

      const distanceKm = placeLat && placeLng
        ? calculateDistanceKm(
            selectedLocation.latitude,
            selectedLocation.longitude,
            placeLat,
            placeLng
          )
        : null;

      return {
        placeId: place.id,
        name: place.displayName?.text || 'Unknown',
        address: place.formattedAddress || 'No address available',
        type: place.primaryType || 'restaurant',
        types: place.types || [],
        latitude: placeLat,
        longitude: placeLng,
        distanceKm: distanceKm ? distanceKm.toFixed(1) : null,
        websiteUri: place.websiteUri || null,
        editorialSummary: place.editorialSummary?.text || null,
        image: null
      };
    });

    // Filter results based on dietary preference types
    let filteredResults = simplifiedResults;
    if (dietaryPreference && dietaryPreference !== 'Down for anything') {
      const dietaryTypeMap = {
        'Vegan': ['vegan_restaurant', 'vegetarian_restaurant'],
        'Vegetarian': ['vegetarian_restaurant', 'vegan_restaurant'],
        'Halal': ['halal_restaurant'],
        'Gluten-free': ['gluten_free_restaurant'],
        'Dairy-free': ['vegan_restaurant'],
        'Nut-free': [],
        'No seafood': [],
        'No pork': ['halal_restaurant']
      };

      const acceptableTypes = dietaryTypeMap[dietaryPreference] || [];
      
      if (acceptableTypes.length > 0) {
        // Prioritize restaurants with matching types, but don't exclude others
        filteredResults = simplifiedResults.sort((a, b) => {
          const aHasType = a.types.some(type => acceptableTypes.includes(type));
          const bHasType = b.types.some(type => acceptableTypes.includes(type));
          
          if (aHasType && !bHasType) return -1;
          if (!aHasType && bHasType) return 1;
          return 0;
        });
      }
    }

    const result = {
      query,
      location: selectedLocation.name,
      results: filteredResults,
      disclaimer: dietaryPreference && dietaryPreference !== 'Down for anything' 
        ? `Results prioritized for ${dietaryPreference} options. Some restaurants may have additional dietary options not reflected in their type.`
        : null
    };

    // Cache the results
    cache.set(cacheKey, result);

    res.json(result);

  } catch (error) {
    console.error('Search restaurants error:', error.response?.data || error.message);
    res.status(500).json({
      error: 'Something went wrong. Please try again.'
    });
  }
});

/**
 * POST /api/place-details
 * 
 * Get restaurant details using Google Places Place Details API
 * 
 * Body:
 * - placeId: string (Google Place ID)
 * - selectedLocationId: string (optional, for distance calculation)
 */
app.post("/api/place-details", async (req, res) => {
  try {
    const { placeId, selectedLocationId } = req.body;

    if (!placeId) {
      return res.status(400).json({
        error: "placeId is required",
      });
    }

    const cacheKey = `details:${placeId}`;
    const cachedResult = cache.get(cacheKey);

    if (cachedResult) {
      return res.json(cachedResult);
    }

    const response = await axios.get(
      `https://places.googleapis.com/v1/places/${placeId}`,
      {
        headers: {
          "X-Goog-Api-Key": GOOGLE_PLACES_API_KEY,
          "X-Goog-FieldMask":
            "id,displayName,formattedAddress,location,types",
        },
      }
    );

    const place = response.data;

    let distanceKm = null;
    if (selectedLocationId) {
      const selectedLocation = locations.find((loc) => loc.id === selectedLocationId);
      if (selectedLocation && place.location?.latitude && place.location?.longitude) {
        distanceKm = calculateDistanceKm(
          selectedLocation.latitude,
          selectedLocation.longitude,
          place.location.latitude,
          place.location.longitude
        ).toFixed(1);
      }
    }

    const result = {
      placeId: place.id,
      name: place.displayName?.text || "Unknown",
      address: place.formattedAddress || "No address available",
      types: place.types || [],
      latitude: place.location?.latitude || null,
      longitude: place.location?.longitude || null,
      distanceKm,
    };

    cache.set(cacheKey, result);

    res.json(result);
  } catch (error) {
    console.error("Place details error:", error.response?.data || error.message);
    res.status(500).json({
      error: "Something went wrong. Please try again.",
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    cache: {
      keys: cache.keys().length,
      stats: cache.getStats()
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Ask Lucyy Backend Server running on http://localhost:${PORT}`);
  console.log(`📍 API Endpoints:`);
  console.log(`   POST http://localhost:${PORT}/api/search-restaurants`);
  console.log(`   GET  http://localhost:${PORT}/api/place-details/:placeId`);
  console.log(`   GET  http://localhost:${PORT}/health\n`);
  
  if (!GOOGLE_PLACES_API_KEY) {
    console.warn('⚠️  WARNING: GOOGLE_PLACES_API_KEY not set in .env file');
  }
});

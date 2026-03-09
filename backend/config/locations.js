/**
 * Predefined locations for Ask Lucyy MVP
 * 
 * These are the only allowed locations to keep queries predictable
 * and avoid needing Google Autocomplete API.
 */

const LOCATIONS = [
  {
    id: 'perth-cbd',
    name: 'Perth CBD',
    searchQuery: 'Perth CBD',
    center: {
      lat: -31.9505,
      lng: 115.8605
    }
  },
  {
    id: 'west-perth',
    name: 'West Perth',
    searchQuery: 'West Perth',
    center: {
      lat: -31.9467,
      lng: 115.8433
    }
  },
  {
    id: 'east-perth',
    name: 'East Perth',
    searchQuery: 'East Perth',
    center: {
      lat: -31.9558,
      lng: 115.8733
    }
  },
  {
    id: 'northbridge',
    name: 'Northbridge',
    searchQuery: 'Northbridge',
    center: {
      lat: -31.9467,
      lng: 115.8589
    }
  }
];

/**
 * Get location by name
 * @param {string} locationName - Name of the location
 * @returns {object|null} Location object or null if not found
 */
function getLocationByName(locationName) {
  return LOCATIONS.find(loc => 
    loc.name.toLowerCase() === locationName.toLowerCase()
  ) || null;
}

/**
 * Calculate distance between two coordinates using Haversine formula
 * @param {number} lat1 - Latitude of point 1
 * @param {number} lng1 - Longitude of point 1
 * @param {number} lat2 - Latitude of point 2
 * @param {number} lng2 - Longitude of point 2
 * @returns {number} Distance in kilometers
 */
function calculateDistance(lat1, lng1, lat2, lng2) {
  const R = 6371; // Earth's radius in km
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return Math.round(distance * 10) / 10; // Round to 1 decimal place
}

function toRad(degrees) {
  return degrees * (Math.PI / 180);
}

module.exports = {
  LOCATIONS,
  getLocationByName,
  calculateDistance
};

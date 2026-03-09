import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Image,
  ActivityIndicator,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

type RootStackParamList = {
  Welcome: undefined;
  Location: undefined;
  Loading: { location: string; cuisines?: string[]; dietaryPreferences?: string[] };
  Cuisine: { location: string };
  DietaryPreferences: { location: string; cuisines: string[] };
  Results: { location: string; cuisines: string[]; dietaryPreferences: string[] };
  RestaurantDetail: { restaurant: Restaurant };
};

type ResultsScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Results'>;
  route: RouteProp<RootStackParamList, 'Results'>;
};

type Restaurant = {
  placeId: string;
  name: string;
  address: string;
  type: string;
  latitude: number;
  longitude: number;
  distanceKm: string | null;
  image: null;
};

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3001';

// Location ID mapping
const LOCATION_ID_MAP: { [key: string]: string } = {
  'Perth CBD': 'perth-cbd',
  'West Perth': 'west-perth',
  'East Perth': 'east-perth',
  'Northbridge': 'northbridge',
};

export default function ResultsScreen({ navigation, route }: ResultsScreenProps) {
  const { location, cuisines, dietaryPreferences } = route.params;
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      setError(null);

      const locationId = LOCATION_ID_MAP[location];
      const cuisine = cuisines[0]; // Single selection
      const dietaryPreference = dietaryPreferences.length > 0 ? dietaryPreferences[0] : undefined;

      const response = await fetch(`${API_BASE_URL}/api/search-restaurants`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          locationId,
          cuisine,
          dietaryPreference,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch restaurants');
      }

      const data = await response.json();
      setRestaurants(data.results || []);
    } catch (err) {
      console.error('Error fetching restaurants:', err);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigation.navigate('DietaryPreferences', { 
      location: route.params.location, 
      cuisines: route.params.cuisines 
    });
  };

  const handleRestaurantPress = (restaurant: Restaurant) => {
    console.log('Restaurant pressed:', restaurant.name);
    navigation.navigate('RestaurantDetail', { restaurant });
  };

  /**
   * Convert dietary preferences to user-friendly labels.
   * 
   * IMPORTANT: We distinguish between:
   * 1. "Venue is completely free of X" (requires explicit verification)
   * 2. "Venue has X-free menu options" (default interpretation)
   * 
   * We use cautious wording like "options available" or "dishes available"
   * to avoid misleading users into thinking the entire restaurant is free of X.
   */
  const convertDietaryToLabel = (preference: string): string => {
    const lowerPref = preference.toLowerCase();
    
    // Handle "no X" preferences - convert to "X-free options"
    if (lowerPref.startsWith('no ')) {
      const item = lowerPref.substring(3); // Remove "no "
      return `${item}-free options`;
    }
    
    // Handle other dietary preferences
    const conversionMap: { [key: string]: string } = {
      'vegetarian': 'vegetarian options',
      'vegan': 'vegan options',
      'halal': 'halal options',
      'gluten-free': 'gluten-free options',
      'dairy-free': 'dairy-free options',
      'nut-free': 'nut-free options',
    };
    
    return conversionMap[lowerPref] || preference;
  };

  /**
   * Generate dynamic title text for results.
   * Format: "Explore {location}' {cuisine} restaurants with {dietary options}"
   * or "Explore {location}' {dietary options} at {cuisine} restaurants"
   */
  const generateTitleText = () => {
    const cuisineText = cuisines && cuisines.length > 0 ? cuisines.join(', ') : '';
    const dietaryLabels = dietaryPreferences && dietaryPreferences.length > 0
      ? dietaryPreferences.map(convertDietaryToLabel)
      : [];
    
    // Build the title based on what filters are present
    if (cuisineText && dietaryLabels.length > 0) {
      // Both cuisine and dietary: "{cuisine} restaurants with {dietary options}"
      return `${cuisineText} restaurants with ${dietaryLabels.join(', ')}`;
    } else if (cuisineText) {
      // Only cuisine: "{cuisine} restaurants"
      return `${cuisineText} restaurants`;
    } else if (dietaryLabels.length > 0) {
      // Only dietary: "restaurants with {dietary options}"
      return `restaurants with ${dietaryLabels.join(', ')}`;
    }
    
    return 'restaurants';
  };

  const titleText = generateTitleText();

  // Split restaurants into two columns for masonry layout
  const leftColumn = restaurants.filter((_: Restaurant, index: number) => index % 2 === 0);
  const rightColumn = restaurants.filter((_: Restaurant, index: number) => index % 2 === 1);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with back button and mascot */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={colors.black} />
          </TouchableOpacity>
          <Image 
            source={require('../../assets/blob.png')} 
            style={styles.mascotSmall}
            resizeMode="contain"
          />
        </View>

        {/* Title */}
        <Text style={styles.title}>
          Explore {location}{'\n'}
          <Text style={styles.titleOrange}>{titleText}</Text>.
        </Text>

        {/* Loading State */}
        {loading && (
          <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color={colors.orange} />
            <Text style={styles.loadingText}>Finding restaurants...</Text>
          </View>
        )}

        {/* Error State */}
        {error && !loading && (
          <View style={styles.centerContainer}>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity style={styles.retryButton} onPress={fetchRestaurants}>
              <Text style={styles.retryButtonText}>Try Again</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Empty State */}
        {!loading && !error && restaurants.length === 0 && (
          <View style={styles.centerContainer}>
            <Text style={styles.emptyText}>
              No restaurants found. Try another cuisine, dietary preference, or nearby area.
            </Text>
          </View>
        )}

        {/* Masonry Grid */}
        {!loading && !error && restaurants.length > 0 && (
          <View style={styles.masonryContainer}>
            {/* Left Column */}
            <View style={styles.column}>
              {leftColumn.map((restaurant: Restaurant) => (
                <TouchableOpacity
                  key={restaurant.placeId}
                  style={styles.card}
                  onPress={() => handleRestaurantPress(restaurant)}
                  activeOpacity={0.7}
                >
                  <View style={styles.imagePlaceholder}>
                    <Text style={styles.imagePlaceholderText}>Images</Text>
                  </View>
                  <View style={styles.cardInfo}>
                    <Text style={styles.restaurantName}>{restaurant.name}</Text>
                    <Text style={styles.address} numberOfLines={2}>{restaurant.address}</Text>
                    {restaurant.distanceKm && (
                      <Text style={styles.distance}>{restaurant.distanceKm} km away</Text>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            {/* Right Column */}
            <View style={styles.column}>
              {rightColumn.map((restaurant: Restaurant) => (
                <TouchableOpacity
                  key={restaurant.placeId}
                  style={styles.card}
                  onPress={() => handleRestaurantPress(restaurant)}
                  activeOpacity={0.7}
                >
                  <View style={styles.imagePlaceholder}>
                    <Text style={styles.imagePlaceholderText}>Images</Text>
                  </View>
                  <View style={styles.cardInfo}>
                    <Text style={styles.restaurantName}>{restaurant.name}</Text>
                    <Text style={styles.address} numberOfLines={2}>{restaurant.address}</Text>
                    {restaurant.distanceKm && (
                      <Text style={styles.distance}>{restaurant.distanceKm} km away</Text>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const colors = {
  background: '#F6F0E7',
  orange: '#F9A21B',
  black: '#000000',
  white: '#FFFFFF',
  gray: '#D3D3D3',
  textPrimary: '#000000',
  textSecondary: 'rgba(0, 0, 0, 0.5)',
};

const typography = {
  heading: {
    fontFamily: 'System',
  },
  body: {
    fontFamily: 'System',
  },
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 32,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  mascotSmall: {
    width: 50,
    height: 50,
  },
  title: {
    ...typography.heading,
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 32,
    lineHeight: 40,
  },
  titleOrange: {
    color: colors.orange,
  },
  masonryContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  column: {
    flex: 1,
    gap: 16,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 0,
  },
  imagePlaceholder: {
    width: '100%',
    height: 160,
    backgroundColor: colors.gray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagePlaceholderText: {
    ...typography.body,
    fontSize: 16,
    color: colors.white,
  },
  cardInfo: {
    padding: 12,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  address: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 4,
    lineHeight: 16,
  },
  distance: {
    fontSize: 12,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: colors.textSecondary,
  },
  errorText: {
    fontSize: 16,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 40,
    lineHeight: 24,
  },
  retryButton: {
    backgroundColor: colors.black,
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 24,
  },
  retryButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '500',
  },
});

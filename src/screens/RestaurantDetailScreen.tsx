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
  Dimensions,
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

type RestaurantDetailScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'RestaurantDetail'>;
  route: RouteProp<RootStackParamList, 'RestaurantDetail'>;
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

type RestaurantDetail = {
  placeId: string;
  name: string;
  address: string;
  types: string[];
  latitude: number | null;
  longitude: number | null;
  distanceKm: string | null;
};

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3001';

// Location ID mapping
const LOCATION_ID_MAP: { [key: string]: string } = {
  'Perth CBD': 'perth-cbd',
  'West Perth': 'west-perth',
  'East Perth': 'east-perth',
  'Northbridge': 'northbridge',
};

const { width } = Dimensions.get('window');

export default function RestaurantDetailScreen({ navigation, route }: RestaurantDetailScreenProps) {
  const basicRestaurant: Restaurant = route.params.restaurant;
  const [restaurantDetail, setRestaurantDetail] = useState<RestaurantDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchRestaurantDetails();
  }, []);

  const fetchRestaurantDetails = async () => {
    try {
      setLoading(true);
      setError(null);

      // Get location ID from the restaurant's address or use a default
      // For now, we'll extract from the address or use a default location
      const selectedLocationId = 'northbridge'; // You can make this dynamic based on the flow

      const response = await fetch(`${API_BASE_URL}/api/place-details`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          placeId: basicRestaurant.placeId,
          selectedLocationId,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch restaurant details');
      }

      const data = await response.json();
      setRestaurantDetail(data);
    } catch (err) {
      console.error('Error fetching restaurant details:', err);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const handleMenuPress = () => {
    console.log('Menu button pressed - Coming soon');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      {/* Fixed Header */}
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

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Loading State */}
        {loading && (
          <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color={colors.orange} />
            <Text style={styles.loadingText}>Loading restaurant details...</Text>
          </View>
        )}

        {/* Error State */}
        {error && !loading && (
          <View style={styles.centerContainer}>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity style={styles.retryButton} onPress={fetchRestaurantDetails}>
              <Text style={styles.retryButtonText}>Try Again</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Content */}
        {!loading && !error && restaurantDetail && (
          <>
            {/* Image Carousel */}
            <View style={styles.imageContainer}>
              <View style={styles.imagePlaceholder}>
                <Text style={styles.imagePlaceholderText}>Images</Text>
              </View>
            </View>

            {/* Restaurant Info */}
            <View style={styles.infoSection}>
              {/* Restaurant Name */}
              <Text style={styles.restaurantName}>{restaurantDetail.name}</Text>

              {/* Types */}
              <Text style={styles.cuisineTypes}>
                {restaurantDetail.types.slice(0, 3).join(', ')}
              </Text>

              {/* Menu Button */}
              <TouchableOpacity 
                style={styles.menuButton}
                onPress={handleMenuPress}
                activeOpacity={0.7}
              >
                <Text style={styles.menuButtonText}>Menu</Text>
              </TouchableOpacity>

              {/* Divider */}
              <View style={styles.divider} />

              {/* Rating & Price - Coming Soon */}
              <View style={styles.placeholderSection}>
                <Text style={styles.sectionTitle}>Rating</Text>
                <Text style={styles.comingSoonText}>Coming soon</Text>
              </View>

              {/* Divider */}
              <View style={styles.divider} />

              {/* Address & Distance */}
              <View style={styles.infoRow}>
                <Ionicons name="location-outline" size={20} color={colors.textSecondary} />
                <View style={styles.infoTextContainer}>
                  <Text style={styles.infoText}>{restaurantDetail.address}</Text>
                  {restaurantDetail.distanceKm && (
                    <Text style={styles.distanceText}>{restaurantDetail.distanceKm} km away</Text>
                  )}
                </View>
              </View>

              {/* Opening Hours - Coming Soon */}
              <View style={styles.placeholderSection}>
                <Text style={styles.sectionTitle}>Opening Hours</Text>
                <Text style={styles.comingSoonText}>Coming soon</Text>
              </View>

              {/* Divider */}
              <View style={styles.divider} />

              {/* About - Coming Soon */}
              <View style={styles.placeholderSection}>
                <Text style={styles.sectionTitle}>About</Text>
                <Text style={styles.comingSoonText}>Coming soon</Text>
              </View>

              {/* Reviews - Coming Soon */}
              <View style={styles.placeholderSection}>
                <Text style={styles.sectionTitle}>Reviews</Text>
                <Text style={styles.comingSoonText}>Coming soon</Text>
              </View>

              {/* Photos - Coming Soon */}
              <View style={styles.placeholderSection}>
                <Text style={styles.sectionTitle}>Photos</Text>
                <Text style={styles.comingSoonText}>Coming soon</Text>
              </View>
            </View>
          </>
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
  lightGray: '#F5F5F5',
  textPrimary: '#000000',
  textSecondary: 'rgba(0, 0, 0, 0.5)',
  border: 'rgba(0, 0, 0, 0.1)',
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
    backgroundColor: colors.background,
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  imageContainer: {
    width: '100%',
    marginBottom: 24,
  },
  imagePlaceholder: {
    width: width - 48,
    height: 240,
    backgroundColor: colors.gray,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    marginHorizontal: 24,
  },
  imagePlaceholderText: {
    ...typography.body,
    fontSize: 18,
    color: colors.white,
  },
  infoSection: {
    paddingHorizontal: 24,
  },
  restaurantName: {
    ...typography.heading,
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  cuisineTypes: {
    ...typography.body,
    fontSize: 16,
    color: colors.textPrimary,
    marginBottom: 20,
    lineHeight: 24,
  },
  menuButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: colors.black,
    backgroundColor: colors.white,
    marginBottom: 24,
  },
  menuButtonText: {
    ...typography.body,
    fontSize: 16,
    fontWeight: '500',
    color: colors.black,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 24,
  },
  ratingPriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  starIcon: {
    fontSize: 18,
  },
  ratingText: {
    ...typography.body,
    fontSize: 16,
    color: colors.textPrimary,
  },
  priceRange: {
    ...typography.body,
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  tag: {
    backgroundColor: colors.lightGray,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  tagText: {
    ...typography.body,
    fontSize: 12,
    color: colors.textPrimary,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    gap: 8,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoText: {
    ...typography.body,
    fontSize: 14,
    color: colors.textPrimary,
    lineHeight: 20,
  },
  distanceText: {
    ...typography.body,
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  descriptionSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    ...typography.heading,
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  descriptionText: {
    ...typography.body,
    fontSize: 14,
    color: colors.textPrimary,
    lineHeight: 22,
  },
  reviewsSection: {
    marginBottom: 24,
  },
  comingSoonText: {
    fontSize: 14,
    fontStyle: 'italic',
    color: colors.textSecondary,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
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
  placeholderSection: {
    marginBottom: 24,
  },
});

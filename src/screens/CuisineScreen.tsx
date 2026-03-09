import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Image,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Feather, Ionicons } from '@expo/vector-icons';

type RootStackParamList = {
  Welcome: undefined;
  Location: undefined;
  Loading: { location: string; cuisines?: string[]; dietaryPreferences?: string[] };
  Cuisine: { location: string };
  DietaryPreferences: { location: string; cuisines: string[] };
  Results: { location: string; cuisines: string[]; dietaryPreferences: string[] };
  RestaurantDetail: { restaurant: any };
};

type CuisineScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Cuisine'>;
  route: RouteProp<RootStackParamList, 'Cuisine'>;
};

const POPULAR_CUISINES = [
  'Italian',
  'Japanese',
  'Chinese',
  'Thai',
  'Mexican',
  'Indian',
  'Korean',
  'Vietnamese',
  'French',
  'Greek',
];

export default function CuisineScreen({ navigation, route }: CuisineScreenProps) {
  const [searchText, setSearchText] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState<string>('');

  const handleChipPress = (cuisine: string) => {
    setSelectedCuisine(cuisine);
  };

  const handleBack = () => {
    navigation.navigate('Location');
  };

  const handleNext = () => {
    if (selectedCuisine) {
      console.log('Selected cuisine:', selectedCuisine);
      console.log('Location:', route.params.location);
      navigation.navigate('Loading', { 
        location: route.params.location,
        cuisines: [selectedCuisine]
      });
    }
  };

  const isButtonEnabled = selectedCuisine.length > 0;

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
          Great! Let's find{'\n'}something good.{'\n'}Pick your cuisine.
        </Text>

        {/* Search Input */}
        <View style={styles.searchContainer}>
          <Feather name="search" size={20} color={colors.textSecondary} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search cuisine"
            placeholderTextColor={colors.textSecondary}
            value={searchText}
            onChangeText={setSearchText}
            returnKeyType="search"
          />
        </View>

        {/* Popular Cuisines */}
        <Text style={styles.popularLabel}>Popular cuisines</Text>
        <View style={styles.chipsContainer}>
          {POPULAR_CUISINES.map((cuisine) => {
            const isSelected = selectedCuisine === cuisine;
            return (
              <TouchableOpacity
                key={cuisine}
                style={[
                  styles.chip,
                  isSelected && styles.chipSelected,
                ]}
                onPress={() => handleChipPress(cuisine)}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.chipText,
                  isSelected && styles.chipTextSelected,
                ]}>
                  {cuisine}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Spacer */}
        <View style={styles.flexSpacer} />

        {/* Next Button */}
        <TouchableOpacity
          style={[
            styles.button,
            !isButtonEnabled && styles.buttonDisabled,
          ]}
          onPress={handleNext}
          disabled={!isButtonEnabled}
          activeOpacity={0.8}
        >
          <Text style={[
            styles.buttonText,
            !isButtonEnabled && styles.buttonTextDisabled,
          ]}>
            Next
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const colors = {
  background: '#F6F0E7',
  orange: '#F9A21B',
  black: '#000000',
  white: '#FFFFFF',
  textPrimary: '#000000',
  textSecondary: 'rgba(0, 0, 0, 0.5)',
  disabled: 'rgba(0, 0, 0, 0.3)',
};

const typography = {
  heading: {
    fontFamily: 'System', // TODO: Replace with 'Lusitana-Bold'
  },
  body: {
    fontFamily: 'System', // TODO: Replace with 'JejuGothic-Regular'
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
    flexGrow: 1,
    paddingHorizontal: 36,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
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
    marginBottom: 40,
    lineHeight: 40,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 14,
    paddingHorizontal: 20,
    paddingVertical: 16,
    marginBottom: 32,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    ...typography.body,
    flex: 1,
    fontSize: 16,
    color: colors.textPrimary,
  },
  popularLabel: {
    ...typography.body,
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  chip: {
    backgroundColor: colors.white,
    borderRadius: 22.5,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  chipSelected: {
    backgroundColor: colors.orange,
  },
  chipText: {
    ...typography.body,
    fontSize: 14,
    color: colors.textPrimary,
  },
  chipTextSelected: {
    color: colors.white,
  },
  flexSpacer: {
    flex: 1,
    minHeight: 40,
  },
  button: {
    width: '100%',
    height: 56,
    backgroundColor: colors.black,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: colors.disabled,
  },
  buttonText: {
    ...typography.body,
    fontSize: 16,
    fontWeight: '500',
    color: colors.white,
  },
  buttonTextDisabled: {
    color: 'rgba(255, 255, 255, 0.6)',
  },
});

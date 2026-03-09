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

type DietaryPreferencesScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'DietaryPreferences'>;
  route: RouteProp<RootStackParamList, 'DietaryPreferences'>;
};

const DIETARY_OPTIONS = [
  'Vegetarian',
  'Halal',
  'Gluten-free',
  'Vegan',
  'Dairy-free',
  'Nut-free',
  'No seafood',
  'No pork',
];

export default function DietaryPreferencesScreen({ navigation, route }: DietaryPreferencesScreenProps) {
  const [searchText, setSearchText] = useState('');
  const [selectedPreference, setSelectedPreference] = useState<string>('');

  const handleChipPress = (preference: string) => {
    setSelectedPreference(preference);
  };

  const handleBack = () => {
    navigation.navigate('Cuisine', { location: route.params.location });
  };

  const handleDownForAnything = () => {
    // Clear all selections and proceed immediately
    console.log('Down for anything!');
    navigation.navigate('Loading', {
      location: route.params.location,
      cuisines: route.params.cuisines,
      dietaryPreferences: [],
    });
  };

  const handleLetsGo = () => {
    if (selectedPreference) {
      console.log('Selected dietary preference:', selectedPreference);
      navigation.navigate('Loading', {
        location: route.params.location,
        cuisines: route.params.cuisines,
        dietaryPreferences: [selectedPreference],
      });
    }
  };

  const isLetsGoEnabled = selectedPreference.length > 0;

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
          Any <Text style={styles.titleOrange}>dietary</Text>{'\n'}preferences?
        </Text>

        {/* Subtitle */}
        <Text style={styles.subtitle}>
          Halal, gluten-free, vegan —{'\n'}I've got you covered
        </Text>

        {/* Search Input */}
        <View style={styles.searchContainer}>
          <Feather name="search" size={20} color={colors.textSecondary} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search dietary preferences"
            placeholderTextColor={colors.textSecondary}
            value={searchText}
            onChangeText={setSearchText}
            returnKeyType="search"
          />
        </View>

        {/* Dietary Options */}
        <View style={styles.chipsContainer}>
          {DIETARY_OPTIONS.map((preference) => {
            const isSelected = selectedPreference === preference;
            return (
              <TouchableOpacity
                key={preference}
                style={[
                  styles.chip,
                  isSelected && styles.chipSelected,
                ]}
                onPress={() => handleChipPress(preference)}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.chipText,
                  isSelected && styles.chipTextSelected,
                ]}>
                  {preference}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Spacer */}
        <View style={styles.flexSpacer} />

        {/* Buttons Row */}
        <View style={styles.buttonsRow}>
          {/* Down for anything button */}
          <TouchableOpacity
            style={styles.buttonOutline}
            onPress={handleDownForAnything}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonOutlineText}>
              Down for anything!
            </Text>
          </TouchableOpacity>

          {/* Let's go button */}
          <TouchableOpacity
            style={[
              styles.buttonSolid,
              !isLetsGoEnabled && styles.buttonDisabled,
            ]}
            onPress={handleLetsGo}
            disabled={!isLetsGoEnabled}
            activeOpacity={0.8}
          >
            <Text style={[
              styles.buttonSolidText,
              !isLetsGoEnabled && styles.buttonTextDisabled,
            ]}>
              Let's go
            </Text>
          </TouchableOpacity>
        </View>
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
    marginBottom: 16,
    lineHeight: 40,
  },
  titleOrange: {
    color: colors.orange,
  },
  subtitle: {
    ...typography.body,
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 32,
    lineHeight: 24,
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
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 16,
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
  buttonsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  buttonOutline: {
    flex: 1,
    height: 56,
    backgroundColor: colors.white,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: colors.black,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonOutlineText: {
    ...typography.body,
    fontSize: 16,
    fontWeight: '500',
    color: colors.black,
  },
  buttonSolid: {
    flex: 1,
    height: 56,
    backgroundColor: colors.black,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: colors.disabled,
  },
  buttonSolidText: {
    ...typography.body,
    fontSize: 16,
    fontWeight: '500',
    color: colors.white,
  },
  buttonTextDisabled: {
    color: 'rgba(255, 255, 255, 0.6)',
  },
});

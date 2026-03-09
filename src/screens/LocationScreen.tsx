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
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Feather } from '@expo/vector-icons';
import { Image } from 'react-native';

type RootStackParamList = {
  Welcome: undefined;
  Location: undefined;
  Loading: { location: string; cuisines?: string[]; dietaryPreferences?: string[] };
  Cuisine: { location: string };
  DietaryPreferences: { location: string; cuisines: string[] };
  Results: { location: string; cuisines: string[]; dietaryPreferences: string[] };
  RestaurantDetail: { restaurant: any };
};

type LocationScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Location'>;
};

const POPULAR_LOCATIONS = [
  'Perth CBD',
  'West Perth',
  'East Perth',
  'Northbridge',
];

export default function LocationScreen({ navigation }: LocationScreenProps) {
  const [location, setLocation] = useState('');

  const handleLocationSubmit = () => {
    if (location.trim()) {
      navigation.navigate('Loading', { location: location.trim() });
    }
  };

  const handleChipPress = (chipLocation: string) => {
    navigation.navigate('Loading', { location: chipLocation });
  };

  const isButtonEnabled = location.trim().length > 0;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with small mascot */}
        <View style={styles.header}>
          <View style={styles.headerSpacer} />
          <Image 
            source={require('../../assets/blob.png')} 
            style={styles.mascotSmall}
            resizeMode="contain"
          />
        </View>

        {/* Title */}
        <Text style={styles.title}>
          First,{'\n'}where shall we eat?
        </Text>

        {/* Search Input */}
        <View style={styles.searchContainer}>
          <Feather name="search" size={20} color={colors.textSecondary} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search destination"
            placeholderTextColor={colors.textSecondary}
            value={location}
            onChangeText={setLocation}
            onSubmitEditing={handleLocationSubmit}
            returnKeyType="search"
          />
        </View>

        {/* Popular Searches */}
        <Text style={styles.popularLabel}>Popular searches</Text>
        <View style={styles.chipsContainer}>
          {POPULAR_LOCATIONS.map((loc) => (
            <TouchableOpacity
              key={loc}
              style={styles.chip}
              onPress={() => handleChipPress(loc)}
              activeOpacity={0.7}
            >
              <Text style={styles.chipText}>{loc}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Spacer */}
        <View style={styles.flexSpacer} />

        {/* Let's Go Button */}
        <TouchableOpacity
          style={[
            styles.button,
            !isButtonEnabled && styles.buttonDisabled,
          ]}
          onPress={handleLocationSubmit}
          disabled={!isButtonEnabled}
          activeOpacity={0.8}
        >
          <Text style={[
            styles.buttonText,
            !isButtonEnabled && styles.buttonTextDisabled,
          ]}>
            Let's go!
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
  headerSpacer: {
    flex: 1,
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
  chipText: {
    ...typography.body,
    fontSize: 14,
    color: colors.textPrimary,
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

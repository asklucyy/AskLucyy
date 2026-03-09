import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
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

type WelcomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Welcome'>;
};

export default function WelcomeScreen({ navigation }: WelcomeScreenProps) {
  const onGetStarted = () => {
    navigation.navigate('Location');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <View style={styles.content}>
        {/* Spacer */}
        <View style={styles.topSpacer} />

        {/* Mascot */}
        <View style={styles.mascotContainer}>
          <Image 
            source={require('../../assets/mascot.png')} 
            style={styles.mascotImage}
            resizeMode="contain"
          />
        </View>

        {/* Tagline */}
        <Text style={styles.tagline}>
          Your Personalised{'\n'}Foodie Mate
        </Text>

        {/* Spacer to push button to bottom */}
        <View style={styles.flexSpacer} />

        {/* Get Started Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={onGetStarted}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const colors = {
  background: '#F6F0E7',
  orange: '#F9A21B',
  black: '#000000',
  white: '#FFFFFF',
  textSecondary: 'rgba(0, 0, 0, 0.7)',
};

const typography = {
  // Structured for easy font swap to Lusitana (headings) + JejuGothic (body)
  heading: {
    fontFamily: 'System', // TODO: Replace with 'Lusitana-Bold'
  },
  headingRegular: {
    fontFamily: 'System', // TODO: Replace with 'Lusitana-Regular'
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
  content: {
    flex: 1,
    paddingHorizontal: 48,
    alignItems: 'center',
  },
  topSpacer: {
    height: 100,
  },
  mascotContainer: {
    marginBottom: 60,
    alignItems: 'center',
  },
  mascotImage: {
    width: 150,
    height: 150,
  },
  tagline: {
    ...typography.body,
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  flexSpacer: {
    flex: 1,
  },
  button: {
    width: '100%',
    height: 56,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 60,
  },
  buttonText: {
    ...typography.body,
    fontSize: 16,
    fontWeight: '500',
    color: colors.white,
  },
});

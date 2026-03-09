import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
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

type LoadingScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Loading'>;
  route: RouteProp<RootStackParamList, 'Loading'>;
};

export default function LoadingScreen({ navigation, route }: LoadingScreenProps) {
  useEffect(() => {
    // Simulate loading for 2 seconds
    const timer = setTimeout(() => {
      const { location, cuisines, dietaryPreferences } = route.params;
      
      if (dietaryPreferences !== undefined) {
        // Coming from Dietary Preferences screen, go to Results
        console.log('Loading complete. Location:', location, 'Cuisines:', cuisines, 'Dietary:', dietaryPreferences);
        navigation.navigate('Results', { location, cuisines: cuisines!, dietaryPreferences });
      } else if (cuisines && cuisines.length > 0) {
        // Coming from Cuisine screen, go to Dietary Preferences
        console.log('Loading complete. Location:', location, 'Cuisines:', cuisines);
        navigation.navigate('DietaryPreferences', { location, cuisines });
      } else {
        // Coming from Location screen, go to Cuisine
        console.log('Loading complete for location:', location);
        navigation.navigate('Cuisine', { location });
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation, route.params]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <View style={styles.content}>
        {/* Large Mascot */}
        <View style={styles.mascotContainer}>
          <Image 
            source={require('../../assets/blob.png')} 
            style={styles.mascotImage}
            resizeMode="contain"
          />
        </View>

        {/* Loading Text */}
        <Text style={styles.loadingText}>
          Crafting places just for you —{'\n'}hang tight
        </Text>
      </View>
    </SafeAreaView>
  );
}

const colors = {
  background: '#F6F0E7',
  textPrimary: '#000000',
};

const typography = {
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
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 48,
  },
  mascotContainer: {
    marginBottom: 60,
  },
  mascotImage: {
    width: 200,
    height: 200,
  },
  loadingText: {
    ...typography.body,
    fontSize: 18,
    color: colors.textPrimary,
    textAlign: 'center',
    lineHeight: 28,
  },
});

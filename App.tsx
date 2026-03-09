import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from './src/screens/WelcomeScreen';
import LocationScreen from './src/screens/LocationScreen';
import LoadingScreen from './src/screens/LoadingScreen';
import CuisineScreen from './src/screens/CuisineScreen';
import DietaryPreferencesScreen from './src/screens/DietaryPreferencesScreen';
import ResultsScreen from './src/screens/ResultsScreen';
import RestaurantDetailScreen from './src/screens/RestaurantDetailScreen';

type RootStackParamList = {
  Welcome: undefined;
  Location: undefined;
  Loading: { location: string; cuisines?: string[]; dietaryPreferences?: string[] };
  Cuisine: { location: string };
  DietaryPreferences: { location: string; cuisines: string[] };
  Results: { location: string; cuisines: string[]; dietaryPreferences: string[] };
  RestaurantDetail: { restaurant: any };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerShown: false,
          animation: 'fade',
        }}
      >
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Location" component={LocationScreen} />
        <Stack.Screen name="Loading" component={LoadingScreen} />
        <Stack.Screen name="Cuisine" component={CuisineScreen} />
        <Stack.Screen name="DietaryPreferences" component={DietaryPreferencesScreen} />
        <Stack.Screen name="Results" component={ResultsScreen} />
        <Stack.Screen name="RestaurantDetail" component={RestaurantDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import ListScreen from '../screens/ListScreen';
import DetailsScreen from '../screens/DetailsScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import colors from '../theme/colors';

const ExploreStack = createNativeStackNavigator();
const FavoritesStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

/**
 * Stack Navigator for Explore flow: Home -> List -> Details.
 */
const ExploreStackNavigator = () => (
  <ExploreStack.Navigator screenOptions={{ headerShown: false }}>
    <ExploreStack.Screen name="Home" component={HomeScreen} />
    <ExploreStack.Screen name="List" component={ListScreen} />
    <ExploreStack.Screen name="Details" component={DetailsScreen} />
  </ExploreStack.Navigator>
);

/**
 * Stack Navigator for Favorites tab so tapping a saved meal opens Details cleanly.
 */
const FavoritesStackNavigator = () => (
  <FavoritesStack.Navigator screenOptions={{ headerShown: false }}>
    <FavoritesStack.Screen name="FavoritesHome" component={FavoritesScreen} />
    <FavoritesStack.Screen name="Details" component={DetailsScreen} />
  </FavoritesStack.Navigator>
);

/**
 * Root navigation container with Bottom Tab Navigator (Explore and Favorites).
 */
const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarStyle: {
            backgroundColor: colors.surface,
            borderTopColor: colors.border,
          },
          tabBarIcon: ({ focused, color, size }) => {
            const iconName =
              route.name === 'Explore'
                ? focused
                  ? 'home'
                  : 'home-outline'
                : focused
                  ? 'heart'
                  : 'heart-outline';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Explore" component={ExploreStackNavigator} />
        <Tab.Screen name="Favorites" component={FavoritesStackNavigator} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

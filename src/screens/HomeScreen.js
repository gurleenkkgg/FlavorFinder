import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import CategoryCard from '../components/CategoryCard';
import MealCard from '../components/MealCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import useApiData from '../hooks/useApiData';
import { getCategories, getRandomMeal, searchMeals } from '../api/mealApi';
import { useFavorites } from '../context/FavoritesContext';
import colors from '../theme/colors';
import { spacing, radius, typography } from '../theme/spacing';

/**
 * Home / Search Screen: entry point with search bar, horizontal categories,
 * "Surprise Me" random recipe button, and Popular Picks.
 */
const HomeScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [randomLoading, setRandomLoading] = useState(false);

  const { isFavorite, toggleFavorite } = useFavorites();

  const {
    data: categories,
    loading: categoriesLoading,
    error: categoriesError,
    refetch: refetchCategories,
  } = useApiData(getCategories);

  const {
    data: popularMeals,
    loading: popularLoading,
    error: popularError,
    refetch: refetchPopular,
  } = useApiData(searchMeals, 'chicken');

  const handleSearchSubmit = () => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      Alert.alert('Enter a keyword', 'Please type a recipe name or ingredient to search.');
      return;
    }
    navigation.navigate('List', {
      query: trimmed,
      title: `Search: ${trimmed}`,
    });
  };

  const handleCategoryPress = (categoryName) => {
    navigation.navigate('List', {
      category: categoryName,
      title: categoryName,
    });
  };

  const handleSurpriseMe = async () => {
    setRandomLoading(true);
    try {
      const meal = await getRandomMeal();
      if (meal) {
        navigation.navigate('Details', { mealId: meal.idMeal, meal });
      } else {
        Alert.alert('No Recipe Found', 'Could not load a random recipe. Please try again.');
      }
    } catch (err) {
      Alert.alert('Connection Error', err?.message || 'Unable to fetch a random recipe.');
    } finally {
      setRandomLoading(false);
    }
  };

  const popularPicks = (popularMeals || []).slice(0, 4);

  return (
    <View style={styles.screen}>
      <Header title="FlavorFinder" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmit={handleSearchSubmit}
        />

        {/* Categories Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <Text style={styles.scrollHint}>scroll &gt;</Text>
        </View>

        {categoriesLoading ? (
          <View style={styles.inlineLoader}>
            <LoadingSpinner message="Loading categories..." />
          </View>
        ) : categoriesError ? (
          <View style={styles.inlineError}>
            <ErrorMessage message={categoriesError} onRetry={refetchCategories} />
          </View>
        ) : (
          <FlatList
            data={categories || []}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.idCategory}
            contentContainerStyle={styles.categoriesList}
            renderItem={({ item }) => (
              <CategoryCard
                category={item}
                onPress={() => handleCategoryPress(item.strCategory)}
              />
            )}
          />
        )}

        {/* Surprise Me Button */}
        <TouchableOpacity
          style={[styles.surpriseButton, randomLoading && styles.surpriseButtonDisabled]}
          onPress={handleSurpriseMe}
          disabled={randomLoading}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel="Surprise Me with a random recipe"
        >
          {randomLoading ? (
            <ActivityIndicator size="small" color={colors.white} />
          ) : (
            <>
              <Ionicons name="dice-outline" size={22} color={colors.white} style={styles.diceIcon} />
              <Text style={styles.surpriseText}>Surprise Me</Text>
            </>
          )}
        </TouchableOpacity>

        {/* Popular Picks Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Picks</Text>
        </View>

        {popularLoading ? (
          <View style={styles.inlineLoader}>
            <LoadingSpinner message="Loading popular picks..." />
          </View>
        ) : popularError ? (
          <View style={styles.inlineError}>
            <ErrorMessage message={popularError} onRetry={refetchPopular} />
          </View>
        ) : (
          popularPicks.map((meal) => (
            <MealCard
              key={meal.idMeal}
              meal={meal}
              isFavorite={isFavorite(meal.idMeal)}
              onToggleFavorite={() => toggleFavorite(meal)}
              onPress={() => navigation.navigate('Details', { mealId: meal.idMeal, meal })}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
    marginBottom: spacing.sm + 2,
  },
  sectionTitle: {
    fontSize: typography.sectionTitle,
    fontWeight: '700',
    color: colors.text,
  },
  scrollHint: {
    fontSize: typography.small,
    color: colors.textMuted,
  },
  categoriesList: {
    paddingVertical: spacing.xs,
  },
  inlineLoader: {
    minHeight: 110,
    justifyContent: 'center',
  },
  inlineError: {
    minHeight: 150,
    justifyContent: 'center',
  },
  surpriseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md - 2,
    marginTop: spacing.lg,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },
  surpriseButtonDisabled: {
    opacity: 0.7,
  },
  diceIcon: {
    marginRight: spacing.sm,
  },
  surpriseText: {
    color: colors.white,
    fontSize: typography.subtitle,
    fontWeight: '700',
  },
});

export default HomeScreen;

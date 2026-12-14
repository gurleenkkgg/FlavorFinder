import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import Header from '../components/Header';
import FavoriteButton from '../components/FavoriteButton';
import IngredientItem from '../components/IngredientItem';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import useApiData from '../hooks/useApiData';
import { getMealById, extractIngredients } from '../api/mealApi';
import { useFavorites } from '../context/FavoritesContext';
import colors from '../theme/colors';
import { spacing, radius, typography } from '../theme/spacing';

/**
 * Details Screen: displays full recipe hero image, absolute FavoriteButton,
 * category/region tags, ingredients with measures, and cooking instructions.
 */
const DetailsScreen = ({ route, navigation }) => {
  const { mealId, meal: initialMeal } = route.params || {};
  const targetId = mealId || initialMeal?.idMeal;

  const { width } = useWindowDimensions();
  const { isFavorite, toggleFavorite } = useFavorites();

  const { data: fetchedMeal, loading, error, refetch } = useApiData(getMealById, targetId);

  const meal = fetchedMeal || initialMeal;
  const ingredients = extractIngredients(meal);
  const heroHeight = Math.min(300, Math.max(200, width * 0.6));

  const hasFullDetails = Boolean(meal?.strInstructions);

  return (
    <View style={styles.screen}>
      <Header title="Meal Details" showBack onBack={() => navigation.goBack()} />

      {loading && !hasFullDetails ? (
        <LoadingSpinner message="Loading recipe details..." />
      ) : error && !hasFullDetails ? (
        <ErrorMessage message={error} onRetry={refetch} />
      ) : !meal ? (
        <ErrorMessage message="Recipe details could not be found." onRetry={refetch} />
      ) : (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Hero Image with absolute-positioned FavoriteButton */}
          <View style={styles.heroContainer}>
            <Image
              source={{ uri: meal.strMealThumb }}
              style={[styles.heroImage, { height: heroHeight }]}
              resizeMode="cover"
            />
            <FavoriteButton
              isFavorite={isFavorite(meal.idMeal)}
              onPress={() => toggleFavorite(meal)}
              size={24}
              style={styles.heroFavorite}
            />
          </View>

          <View style={styles.body}>
            <Text style={styles.mealTitle}>{meal.strMeal}</Text>

            {/* Category & Region Tags */}
            <View style={styles.tagsRow}>
              {meal.strCategory ? (
                <View style={styles.tag}>
                  <Text style={styles.tagText}>{meal.strCategory}</Text>
                </View>
              ) : null}
              {meal.strArea ? (
                <View style={styles.tag}>
                  <Text style={styles.tagText}>{meal.strArea}</Text>
                </View>
              ) : null}
            </View>

            {/* Ingredients Section */}
            <Text style={styles.sectionTitle}>Ingredients</Text>
            {ingredients.length > 0 ? (
              <View style={styles.ingredientsList}>
                {ingredients.map((item) => (
                  <IngredientItem
                    key={item.id}
                    measure={item.measure}
                    ingredient={item.ingredient}
                  />
                ))}
              </View>
            ) : (
              <Text style={styles.fallbackText}>No ingredient information available.</Text>
            )}

            {/* Instructions Section */}
            <Text style={styles.sectionTitle}>Instructions</Text>
            <Text style={styles.instructions}>
              {meal.strInstructions?.trim() || 'No cooking instructions provided.'}
            </Text>
          </View>
        </ScrollView>
      )}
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
    paddingBottom: spacing.xl,
  },
  heroContainer: {
    position: 'relative',
    width: '100%',
    backgroundColor: colors.tagBackground,
  },
  heroImage: {
    width: '100%',
  },
  heroFavorite: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    width: 42,
    height: 42,
    borderRadius: 21,
  },
  body: {
    padding: spacing.md,
  },
  mealTitle: {
    fontSize: typography.title,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.lg,
  },
  tag: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md - 2,
    paddingVertical: spacing.xs + 1,
    marginRight: spacing.sm,
    marginBottom: spacing.xs,
  },
  tagText: {
    fontSize: typography.caption,
    fontWeight: '600',
    color: colors.primaryDark,
  },
  sectionTitle: {
    fontSize: typography.sectionTitle,
    fontWeight: '700',
    color: colors.text,
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  ingredientsList: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    marginBottom: spacing.lg,
  },
  instructions: {
    fontSize: typography.body,
    lineHeight: 23,
    color: colors.text,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  fallbackText: {
    fontSize: typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
});

export default DetailsScreen;

import React, { useCallback } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import MealCard from '../components/MealCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import useApiData from '../hooks/useApiData';
import { getMealsByCategory, searchMeals } from '../api/mealApi';
import { useFavorites } from '../context/FavoritesContext';
import colors from '../theme/colors';
import { spacing, typography } from '../theme/spacing';

/**
 * List Screen: displays a scrollable FlatList of meals matching a category or search query.
 */
const ListScreen = ({ route, navigation }) => {
  const { query, category, title } = route.params || {};
  const { isFavorite, toggleFavorite } = useFavorites();

  const fetchList = useCallback(
    (param) => (category ? getMealsByCategory(param) : searchMeals(param)),
    [category]
  );

  const paramValue = category || query || '';
  const { data: meals, loading, error, refetch } = useApiData(fetchList, paramValue);

  const mealList = meals || [];

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="restaurant-outline" size={48} color={colors.textMuted} />
      <Text style={styles.emptyTitle}>No recipes found</Text>
      <Text style={styles.emptySubtitle}>
        Try searching for another keyword or browsing a different category.
      </Text>
    </View>
  );

  return (
    <View style={styles.screen}>
      <Header
        title={title || category || query || 'Recipes'}
        showBack
        onBack={() => navigation.goBack()}
      />

      {loading ? (
        <LoadingSpinner message="Fetching recipes..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={refetch} />
      ) : (
        <FlatList
          data={mealList}
          keyExtractor={(item) => item.idMeal}
          contentContainerStyle={[
            styles.listContent,
            mealList.length === 0 && styles.emptyListContent,
          ]}
          ListHeaderComponent={
            mealList.length > 0 ? (
              <Text style={styles.resultsCount}>
                {mealList.length} {mealList.length === 1 ? 'result' : 'results'}
              </Text>
            ) : null
          }
          ListEmptyComponent={renderEmpty}
          renderItem={({ item }) => (
            <MealCard
              meal={item}
              fallbackCategory={category}
              isFavorite={isFavorite(item.idMeal)}
              onToggleFavorite={() => toggleFavorite(item)}
              onPress={() => navigation.navigate('Details', { mealId: item.idMeal, meal: item })}
            />
          )}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  resultsCount: {
    fontSize: typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.sm + 2,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  emptyTitle: {
    marginTop: spacing.sm + 4,
    fontSize: typography.sectionTitle,
    fontWeight: '700',
    color: colors.text,
  },
  emptySubtitle: {
    marginTop: spacing.xs,
    fontSize: typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

export default ListScreen;

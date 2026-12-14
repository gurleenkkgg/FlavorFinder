import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import MealCard from '../components/MealCard';
import { useFavorites } from '../context/FavoritesContext';
import colors from '../theme/colors';
import { spacing, radius, typography } from '../theme/spacing';

/**
 * Favorites Screen: displays meals saved in session state via useReducer + Context.
 */
const FavoritesScreen = ({ navigation }) => {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const renderEmpty = () => (
    <View style={styles.emptyCard}>
      <Ionicons name="heart-outline" size={36} color={colors.textMuted} />
      <Text style={styles.emptyTitle}>No favorites yet.</Text>
      <Text style={styles.emptySubtitle}>Tap the heart on any meal to save it.</Text>
    </View>
  );

  return (
    <View style={styles.screen}>
      <Header title="Favorites" />

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.idMeal}
        contentContainerStyle={[
          styles.listContent,
          favorites.length === 0 && styles.emptyListContent,
        ]}
        ListHeaderComponent={
          favorites.length > 0 ? (
            <Text style={styles.countText}>
              {favorites.length} saved {favorites.length === 1 ? 'meal' : 'meals'} (this session)
            </Text>
          ) : null
        }
        ListEmptyComponent={renderEmpty}
        renderItem={({ item }) => (
          <MealCard
            meal={item}
            isFavorite={isFavorite(item.idMeal)}
            onToggleFavorite={() => toggleFavorite(item)}
            onPress={() => navigation.navigate('Details', { mealId: item.idMeal, meal: item })}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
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
  countText: {
    fontSize: typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.sm + 2,
  },
  emptyCard: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.xl,
  },
  emptyTitle: {
    marginTop: spacing.sm + 2,
    fontSize: typography.subtitle,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  emptySubtitle: {
    marginTop: spacing.xs,
    fontSize: typography.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
});

export default FavoritesScreen;

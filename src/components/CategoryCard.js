import React from 'react';
import { Text, Image, TouchableOpacity, StyleSheet, useWindowDimensions } from 'react-native';
import colors from '../theme/colors';
import { spacing, radius, typography } from '../theme/spacing';

/**
 * Horizontal category card displaying a thumbnail image and category label.
 */
const CategoryCard = ({ category, onPress }) => {
  const { width } = useWindowDimensions();
  const cardWidth = Math.max(104, Math.min(130, width * 0.28));

  return (
    <TouchableOpacity
      style={[styles.card, { width: cardWidth }]}
      onPress={onPress}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.strCategory} recipes`}
    >
      <Image
        source={{ uri: category.strCategoryThumb }}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.title} numberOfLines={1}>
        {category.strCategory}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    marginRight: spacing.sm + 4,
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 68,
    borderRadius: radius.sm,
    marginBottom: spacing.xs + 2,
  },
  title: {
    fontSize: typography.caption,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
  },
});

export default CategoryCard;

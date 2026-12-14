import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Animated,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import FavoriteButton from './FavoriteButton';
import colors from '../theme/colors';
import { spacing, radius, typography } from '../theme/spacing';

/**
 * Reusable meal card with thumbnail, metadata, absolute-positioned FavoriteButton,
 * and a subtle fade-in animation on mount.
 */
const MealCard = ({ meal, fallbackCategory, isFavorite, onToggleFavorite, onPress }) => {
  const { width } = useWindowDimensions();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 280,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const thumbSize = width < 360 ? 72 : 84;
  const categoryText = meal.strCategory || fallbackCategory || '';
  const areaText = meal.strArea || '';
  const subtitle = [categoryText, areaText].filter(Boolean).join('  |  ') || 'Tap for full recipe';

  return (
    <Animated.View style={{ opacity: fadeAnim }}>
      <TouchableOpacity
        style={styles.card}
        onPress={onPress}
        activeOpacity={0.85}
        accessibilityRole="button"
        accessibilityLabel={`View recipe for ${meal.strMeal}`}
      >
        <Image
          source={{ uri: meal.strMealThumb }}
          style={[styles.thumbnail, { width: thumbSize, height: thumbSize }]}
          resizeMode="cover"
        />

        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={2}>
            {meal.strMeal}
          </Text>
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        </View>

        {onToggleFavorite && (
          <FavoriteButton
            isFavorite={isFavorite}
            onPress={onToggleFavorite}
            size={20}
            style={styles.favoriteButton}
          />
        )}

        <Ionicons
          name="chevron-forward"
          size={18}
          color={colors.textMuted}
          style={styles.chevron}
        />
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm + 2,
    marginBottom: spacing.sm + 4,
    position: 'relative',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  thumbnail: {
    borderRadius: radius.sm,
    backgroundColor: colors.tagBackground,
  },
  content: {
    flex: 1,
    marginLeft: spacing.sm + 4,
    marginRight: spacing.xl + 4,
    justifyContent: 'center',
  },
  title: {
    fontSize: typography.subtitle,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: typography.caption,
    color: colors.textSecondary,
  },
  favoriteButton: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
  },
  chevron: {
    position: 'absolute',
    bottom: spacing.sm,
    right: spacing.sm + 4,
  },
});

export default MealCard;

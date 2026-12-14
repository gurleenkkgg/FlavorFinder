import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';
import { spacing, typography } from '../theme/spacing';

/**
 * Displays a single ingredient row with bullet, measurement, and ingredient name.
 */
const IngredientItem = ({ measure, ingredient }) => {
  return (
    <View style={styles.row}>
      <View style={styles.bullet} />
      <Text style={styles.measure}>{measure || '-'}</Text>
      <Text style={styles.ingredient}>{ingredient}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs + 2,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginRight: spacing.sm + 2,
  },
  measure: {
    width: 100,
    fontSize: typography.body,
    fontWeight: '600',
    color: colors.textSecondary,
    marginRight: spacing.sm,
  },
  ingredient: {
    flex: 1,
    fontSize: typography.body,
    color: colors.text,
  },
});

export default IngredientItem;

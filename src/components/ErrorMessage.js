import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { spacing, radius, typography } from '../theme/spacing';

/**
 * Displays an error state with an icon, message, and optional retry button.
 */
const ErrorMessage = ({ message = 'Something went wrong.', onRetry }) => {
  return (
    <View style={styles.container}>
      <Ionicons name="alert-circle-outline" size={44} color={colors.error} />
      <Text style={styles.title}>Unable to Load</Text>
      <Text style={styles.message}>{message}</Text>
      {onRetry && (
        <TouchableOpacity style={styles.retryButton} onPress={onRetry} accessibilityRole="button">
          <Ionicons name="refresh" size={18} color={colors.white} style={styles.retryIcon} />
          <Text style={styles.retryText}>Try Again</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  title: {
    marginTop: spacing.sm,
    fontSize: typography.sectionTitle,
    fontWeight: '700',
    color: colors.text,
  },
  message: {
    marginTop: spacing.xs,
    fontSize: typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.pill,
  },
  retryIcon: {
    marginRight: spacing.xs + 2,
  },
  retryText: {
    color: colors.white,
    fontSize: typography.body,
    fontWeight: '600',
  },
});

export default ErrorMessage;

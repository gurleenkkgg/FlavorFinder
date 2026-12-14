import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';
import { spacing, typography } from '../theme/spacing';

/**
 * Centered loading indicator shown during async API requests.
 */
const LoadingSpinner = ({ message = 'Loading recipes...' }) => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.primary} />
      {message ? <Text style={styles.message}>{message}</Text> : null}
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
  message: {
    marginTop: spacing.sm + 4,
    fontSize: typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

export default LoadingSpinner;

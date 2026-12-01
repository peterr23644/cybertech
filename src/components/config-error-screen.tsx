import { StyleSheet, Text, View } from 'react-native';

import { Colors, FontSizes, Spacing } from '@/theme';

/**
 * Shown instead of crashing when a required EXPO_PUBLIC_ env variable is
 * missing at startup (e.g. the build wasn't given the Clerk publishable key).
 */
export function ConfigErrorScreen({ missingVariable }: { missingVariable: string }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>App isn&apos;t set up yet</Text>
      <Text style={styles.body}>
        The app is missing the {missingVariable} setting. Please let the app&apos;s developer know.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  title: {
    fontSize: FontSizes.xl,
    color: Colors.text,
    fontWeight: '700',
    textAlign: 'center',
  },
  body: {
    fontSize: FontSizes.md,
    color: Colors.text,
    textAlign: 'center',
  },
});

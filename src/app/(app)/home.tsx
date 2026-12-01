import { useClerk } from '@clerk/expo';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, FontSizes, Radius, Spacing } from '@/theme';

export default function HomeScreen() {
  const { signOut } = useClerk();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [error, setError] = useState('');

  const handleSignOut = useCallback(async () => {
    if (isSigningOut) return;
    setError('');
    setIsSigningOut(true);

    try {
      await signOut();
      router.replace('/sign-in');
    } catch (err) {
      console.error('Sign out failed', err);
      setError('Could not sign out. Please try again.');
      setIsSigningOut(false);
    }
  }, [signOut, isSigningOut]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>
      <Text style={styles.subtitle}>
        Let&apos;s do a short, friendly self-check together.
      </Text>
      <Pressable
        accessibilityLabel="Start the self-check"
        accessibilityRole="button"
        style={styles.button}
        onPress={() => router.push('/chat')}>
        <Text style={styles.buttonText}>Start</Text>
      </Pressable>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Pressable
        accessibilityLabel="Sign out"
        accessibilityRole="button"
        style={styles.signOutButton}
        onPress={handleSignOut}
        disabled={isSigningOut}>
        <Text style={styles.signOutText}>{isSigningOut ? 'Signing out...' : 'Sign out'}</Text>
      </Pressable>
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
  },
  subtitle: {
    fontSize: FontSizes.md,
    color: Colors.text,
    textAlign: 'center',
  },
  button: {
    backgroundColor: Colors.accent,
    borderRadius: Radius.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    minHeight: 44,
    minWidth: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.lg,
  },
  buttonText: {
    color: Colors.background,
    fontSize: FontSizes.md,
    fontWeight: '600',
  },
  signOutButton: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    minHeight: 44,
    minWidth: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signOutText: {
    color: Colors.accent,
    fontSize: FontSizes.md,
    fontWeight: '600',
  },
  error: {
    color: '#D64545',
    fontSize: FontSizes.sm,
    textAlign: 'center',
  },
});

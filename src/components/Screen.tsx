import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, spacing } from '@/theme';
import { AppText } from './AppText';

type Props = {
  title: string;
  /** Element shown on the right of the header (e.g. a "Today" chip). */
  right?: ReactNode;
  /** Show a back button (for screens outside the tab bar). */
  back?: boolean;
  children?: ReactNode;
};

/** Indigo header + lavender scrollable body, matching the Fuelwise reference screens. */
export function Screen({ title, right, back, children }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.root}>
      <View style={[styles.header, { paddingTop: insets.top + spacing.md }]}>
        <View style={styles.side}>
          {back && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Go back"
              onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
              style={styles.back}
            >
              <Ionicons name="chevron-back" size={22} color={colors.white} />
            </Pressable>
          )}
        </View>
        <AppText variant="subtitle" color={colors.white} style={styles.title}>
          {title.toUpperCase()}
        </AppText>
        <View style={[styles.side, styles.sideRight]}>{right}</View>
      </View>
      <ScrollView
        style={styles.body}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 120 }]}
      >
        {children}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.indigo },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  title: { flex: 1, letterSpacing: 1, textAlign: 'center' },
  side: { minWidth: 72, flexDirection: 'row' },
  sideRight: { justifyContent: 'flex-end' },
  back: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    backgroundColor: colors.lavender,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  content: { padding: spacing.lg, gap: spacing.md },
});

import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { colors, spacing } from '@/theme';

const links: { label: string; href: Href }[] = [
  { label: 'Weight', href: '/weight' },
  { label: 'Workouts', href: '/workouts' },
  { label: 'Saved meals', href: '/saved-meals' },
];

export default function Profile() {
  return (
    <Screen title="Profile">
      <Card style={styles.card}>
        <AppText variant="subtitle">Goals & targets</AppText>
        <AppText color={colors.muted}>
          Personal info, auto-calculated targets, veg/non-veg day rules and food preferences.
        </AppText>
      </Card>
      <Card style={styles.list}>
        {links.map((l) => (
          <Pressable key={l.label} onPress={() => router.push(l.href)} style={styles.row}>
            <AppText variant="bodyBold">{l.label}</AppText>
            <Ionicons name="chevron-forward" size={20} color={colors.muted} />
          </Pressable>
        ))}
      </Card>
      <View />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.sm },
  list: { paddingVertical: spacing.sm },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
});

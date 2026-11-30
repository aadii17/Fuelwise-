import { StyleSheet } from 'react-native';

import { colors, spacing } from '@/theme';
import { AppText } from './AppText';
import { Card } from './Card';

/** Temporary body for screens that haven't been built yet. */
export function Placeholder({ text }: { text: string }) {
  return (
    <Card style={styles.card}>
      <AppText variant="subtitle">Coming soon</AppText>
      <AppText color={colors.muted}>{text}</AppText>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.sm },
});

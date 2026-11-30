import { StyleSheet, View } from 'react-native';

import { colors, radius, spacing } from '@/theme';
import { AppText } from './AppText';

type Props = {
  label: string;
  value: number;
  target: number;
  color: string;
  unit?: string;
};

export function MacroBar({ label, value, target, color, unit = 'g' }: Props) {
  const pct = target > 0 ? Math.min(value / target, 1) : 0;
  return (
    <View style={styles.row}>
      <View style={styles.labels}>
        <AppText variant="bodyBold">{label}</AppText>
        <AppText variant="caption" color={colors.muted}>
          {value} / {target}
          {unit}
        </AppText>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${pct * 100}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { gap: spacing.xs },
  labels: { flexDirection: 'row', justifyContent: 'space-between' },
  track: {
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.lavender100,
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: radius.pill },
});

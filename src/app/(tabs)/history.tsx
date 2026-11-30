import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Placeholder } from '@/components/Placeholder';
import { Screen } from '@/components/Screen';
import { colors, radius, spacing } from '@/theme';

function TodayChip() {
  return (
    <View style={styles.chip}>
      <AppText variant="bodyBold">Today</AppText>
    </View>
  );
}

export default function History() {
  return (
    <Screen title="History" right={<TodayChip />}>
      <Placeholder text="Calendar of past days with dots for meals, workouts and goals hit, plus your streak." />
    </Screen>
  );
}

const styles = StyleSheet.create({
  chip: {
    backgroundColor: colors.yellow,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
  },
});

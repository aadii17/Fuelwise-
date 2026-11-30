import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { CalorieRing } from '@/components/CalorieRing';
import { Card } from '@/components/Card';
import { MacroBar } from '@/components/MacroBar';
import { Pill } from '@/components/Pill';
import { Screen } from '@/components/Screen';
import { colors, radius, spacing } from '@/theme';

// Sample numbers until Supabase is wired up.
const today = {
  calories: { consumed: 1240, target: 2100 },
  protein: { value: 72, target: 130 },
  carbs: { value: 145, target: 240 },
  fat: { value: 38, target: 65 },
  fiber: { value: 18, target: 30 },
};

export default function Home() {
  const [tab, setTab] = useState<'dashboard' | 'log'>('dashboard');

  return (
    <Screen title="Fuelwise">
      <View style={styles.segment}>
        <Pill label="Dashboard" active={tab === 'dashboard'} onPress={() => setTab('dashboard')} />
        <Pill label="Today's log" active={tab === 'log'} onPress={() => setTab('log')} />
      </View>

      {tab === 'dashboard' ? (
        <>
          <Card style={styles.ringCard}>
            <AppText variant="title">CALORIES TODAY</AppText>
            <CalorieRing consumed={today.calories.consumed} target={today.calories.target} />
            <AppText variant="caption" color={colors.muted}>
              {today.calories.consumed} eaten · {today.calories.target} target
            </AppText>
          </Card>

          <Card style={styles.macros}>
            <AppText variant="title">MACROS</AppText>
            <MacroBar label="Protein" color={colors.protein} {...today.protein} />
            <MacroBar label="Carbs" color={colors.carbs} {...today.carbs} />
            <MacroBar label="Fat" color={colors.fat} {...today.fat} />
            <MacroBar label="Fiber" color={colors.fiber} {...today.fiber} />
          </Card>

          <Pressable onPress={() => router.push('/suggestions')}>
            <Card style={styles.suggest}>
              <AppText variant="subtitle" color={colors.white}>
                What should I eat next?
              </AppText>
              <AppText color={colors.lavender300}>
                Get an AI meal idea based on your remaining {today.protein.target - today.protein.value}g protein.
              </AppText>
              <View style={styles.cta}>
                <AppText variant="bodyBold">Get suggestion</AppText>
              </View>
            </Card>
          </Pressable>
        </>
      ) : (
        <Card>
          <AppText variant="subtitle">No meals yet</AppText>
          <AppText color={colors.muted}>Tap the yellow + to log your first meal.</AppText>
        </Card>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  segment: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    backgroundColor: colors.indigo,
    borderRadius: radius.pill,
    padding: spacing.xs,
  },
  ringCard: { alignItems: 'center', gap: spacing.md },
  macros: { gap: spacing.md },
  suggest: { backgroundColor: colors.navy, gap: spacing.sm },
  cta: {
    alignSelf: 'flex-start',
    marginTop: spacing.sm,
    backgroundColor: colors.yellow,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
});

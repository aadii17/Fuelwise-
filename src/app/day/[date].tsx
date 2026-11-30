import { useLocalSearchParams } from 'expo-router';

import { Placeholder } from '@/components/Placeholder';
import { Screen } from '@/components/Screen';

export default function DayDetail() {
  const { date } = useLocalSearchParams<{ date: string }>();
  return (
    <Screen title={date ?? 'Day'} back>
      <Placeholder text="Full breakdown of the day plus an AI summary." />
    </Screen>
  );
}

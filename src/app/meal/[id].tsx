import { useLocalSearchParams } from 'expo-router';

import { Placeholder } from '@/components/Placeholder';
import { Screen } from '@/components/Screen';

export default function MealDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <Screen title="Meal" back>
      <Placeholder text={`View or edit meal ${id}, adjust items, or save it as a template.`} />
    </Screen>
  );
}

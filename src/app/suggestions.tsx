import { Placeholder } from '@/components/Placeholder';
import { Screen } from '@/components/Screen';

export default function Suggestions() {
  return (
    <Screen title="Suggestions" back>
      <Placeholder text="Meal ideas tuned to your remaining macros and today's veg/non-veg mode." />
    </Screen>
  );
}

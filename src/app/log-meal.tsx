import { Placeholder } from '@/components/Placeholder';
import { Screen } from '@/components/Screen';

export default function LogMeal() {
  return (
    <Screen title="Log meal" back>
      <Placeholder text='Type your meal like "2 chapatis, 100 g paneer, 1 cup chai" and AI will work out the macros.' />
    </Screen>
  );
}

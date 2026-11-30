import { Text, type TextProps } from 'react-native';

import { colors, type } from '@/theme';

type Variant = keyof typeof type;

type Props = TextProps & {
  variant?: Variant;
  color?: string;
};

/** Text that always uses Nunito and the Fuelwise type scale. */
export function AppText({ variant = 'body', color = colors.navy, style, ...rest }: Props) {
  return <Text style={[type[variant], { color }, style]} {...rest} />;
}

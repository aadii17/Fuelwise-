/**
 * Fuelwise design tokens.
 * Core palette: navy #2F3273, indigo #4D50A2, yellow #F9DF77, white.
 * Accessibility rule: yellow is a surface colour only — never use it as text on white.
 */

export const colors = {
  // Core brand
  navy: '#2F3273',
  indigo: '#4D50A2',
  yellow: '#F9DF77',
  white: '#FFFFFF',

  // Surfaces & neutrals
  lavender: '#EFF0FA', // page background
  lavender100: '#E3E4F5',
  lavender300: '#B9BBE6', // secondary chips, chart remainder
  muted: '#7A7DA8', // secondary text on white
  border: '#E3E4F5',

  // Status
  success: '#22B07D',
  warning: '#F29B4B',
  danger: '#E5484D',

  // Macros
  protein: '#4D50A2',
  carbs: '#F9DF77',
  fat: '#9B9FE0',
  fiber: '#22B07D',
} as const;

export const fonts = {
  regular: 'Nunito_400Regular',
  semibold: 'Nunito_600SemiBold',
  bold: 'Nunito_700Bold',
  extrabold: 'Nunito_800ExtraBold',
} as const;

export const radius = {
  sm: 10,
  md: 16,
  lg: 24,
  pill: 999,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

/** Type scale from the Nunito reference: 14 / 16 / 18 / 20 / 24 / 28. */
export const type = {
  caption: { fontFamily: fonts.semibold, fontSize: 14 },
  body: { fontFamily: fonts.regular, fontSize: 16 },
  bodyBold: { fontFamily: fonts.bold, fontSize: 16 },
  subtitle: { fontFamily: fonts.bold, fontSize: 18 },
  title: { fontFamily: fonts.extrabold, fontSize: 20 },
  heading: { fontFamily: fonts.extrabold, fontSize: 24 },
  display: { fontFamily: fonts.extrabold, fontSize: 28 },
} as const;

export const shadow = {
  card: {
    shadowColor: colors.navy,
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
} as const;

export const theme = { colors, fonts, radius, spacing, type, shadow };
export type Theme = typeof theme;

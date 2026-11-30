# Fuelwise

Calorie, macro and workout tracker built for Indian food — log meals in plain language
("2 chapatis, 100 g paneer, 1 cup chai") and get AI meal guidance based on what's left in your day.

Built with **Expo + React Native + TypeScript**, so one codebase runs on Android, iOS and the web.

## Stack

- Expo SDK 58, React Native, TypeScript
- Expo Router (file-based navigation, `src/app/`)
- Nunito via `@expo-google-fonts/nunito`, `react-native-svg` for charts
- Planned: Supabase (database, auth, AI functions), TanStack Query

## Run locally

```bash
npm install
npx expo start        # scan the QR code with Expo Go, or press w for web
```

## Build the Android APK

```bash
npx eas-cli@latest login
npx eas-cli@latest build -p android --profile preview
```

## Project structure

```
src/
  app/          # screens (every file is a route)
    (tabs)/     # Home, Insights, +, History, Profile
  components/   # shared UI (Screen, Card, Pill, CalorieRing, MacroBar…)
  theme/        # colours, fonts, spacing, type scale
```

## Theme

| Token | Hex |
|---|---|
| Navy | `#2F3273` |
| Indigo | `#4D50A2` |
| Yellow | `#F9DF77` |
| Lavender (background) | `#EFF0FA` |

Yellow is used only as a surface colour (with navy text on it), never as text on white.

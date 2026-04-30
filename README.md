# NutriAI

A premium AI-powered nutrition tracking app for iOS and Android, built with **Expo + React Native + TypeScript**.

> Smart Nutrition. Real Results.

![Made with Expo](https://img.shields.io/badge/Expo-SDK%2054-000020?logo=expo)
![Platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android-lightgrey)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript)

---

## Features

A complete cross-platform mobile app with 30+ screens, premium animations, and full local-first state.

### Onboarding (6 steps)
- Goal selection (Lose / Gain / Maintain)
- Body data (age, height, weight)
- Activity level
- Diet preferences + allergies
- **Personalized plan** computed via Mifflin-St Jeor BMR + TDEE + macro split
- Account creation (mocked Google / Apple / Email)

### Main app (5 tabs)
- **Home dashboard** — animated calorie ring, macro progress, today's meals, water widget, quick actions, premium banner
- **Plan** — Day / Week / Month tabs, meals grouped by Breakfast / Lunch / Snack / Dinner
- **Scan (FAB)** — live `expo-camera` viewfinder with corner brackets and animated scan line, mock AI analyzing screen with progress ring + streaming step list, then add-to-meal flow
- **Insights** — nutrition score, animated weekly calorie chart (custom SVG), macro balance and consistency stats
- **Profile** — user card with stats (goal/current/streak), premium pill, settings rows, sign-out/reset

### Secondary screens
- **Search Foods** — recent + popular + live search over a typed food DB
- **Add to Meal** — slider for serving size, meal type chips, optional note
- **Meal Detail** — hero, macros with animated rings, ingredients, edit/swap/delete
- **Water Intake** — animated glass fill, +250 / +500 ml buttons, weekly chart
- **AI Coach** — chat UI with quick-start prompts, typing indicator, structured suggestion cards
- **Grocery List** — All / Pantry / Fridge filters, sectioned items, check/uncheck with haptics, "Order from Instacart" CTA
- **Notifications** — Today / Yesterday groups, unread dots, mark all read
- **Premium** — gold-themed paywall with monthly / yearly toggle and "Save 50%" tag, perks list, free-trial CTA
- **Achievements** — streak hero with flame, badge grid (locked/unlocked)

### Empty / error states
- Scan Failed (try again / add manually)
- Offline (retry)
- Empty meal logs in dashboard / plan

### Premium animations & visual polish
- **Reanimated 3 / 4** for all transitions, springs, and worklets (no JS-thread jank)
- Animated SVG ring (calorie + analyzing + macro micro-rings) with gradient stroke
- Smooth `FadeInDown` / `FadeIn` orchestration on every screen mount
- Pressable spring scale on buttons and cards
- Haptic feedback on key interactions (`expo-haptics`)
- Linear gradients (`expo-linear-gradient`) on hero, splash, paywall, dashboard
- Dark, premium green theme matching the supplied design

---

## Tech Stack

| Concern | Library |
| --- | --- |
| Framework | Expo SDK 54 + React Native 0.81 |
| Language | TypeScript (strict) |
| Navigation | React Navigation (native stack + bottom tabs) |
| State | Zustand (with persist + AsyncStorage) |
| Animations | react-native-reanimated 4, moti, react-native-gesture-handler |
| Camera | expo-camera |
| Charts | Custom SVG (`react-native-svg`) |
| Visuals | expo-linear-gradient, expo-blur, @expo/vector-icons |
| Haptics | expo-haptics |
| Date | dayjs |

---

## Project structure

```
src/
├── components/        Shared UI (Screen, Header, PrimaryButton, Card, CalorieRing, MiniMacro, MealRow, …)
├── data/              Static data (FOOD_DB, seed grocery/notifications/achievements, AI replies)
├── navigation/        RootNavigator, MainTabs, OnboardingNavigator, types
├── screens/           One folder per area (onboarding, main, scan, plan, water, coach, progress, grocery, notifications, profile, premium, achievements, states)
├── store/             Zustand stores (app + onboarding draft)
├── theme/             colors, radii, spacing, typography, shadows
├── types/             Shared TS types
└── utils/             Nutrition math (BMR/TDEE/macro split)
```

---

## Run locally

```bash
npm install --legacy-peer-deps
npx expo start
```

Then:
- Press `i` for iOS simulator (macOS only)
- Press `a` for Android emulator
- Press `w` for web preview
- Or scan the QR code with the **Expo Go** app on your phone

To produce a native build:

```bash
npx expo prebuild
npx expo run:ios     # macOS
npx expo run:android
```

---

## Notes

- **Mock AI**: the food scanner returns a randomized result from the typed food DB after a ~2.4s "analyzing" animation. Wiring up real OpenAI Vision / a custom model is a one-file change in `src/data/foods.ts` (`mockScanResult`).
- **Auth & payments are mocked**: any onboarding "Continue with …" button completes onboarding; the premium "Start Free Trial" CTA toggles the local `isPremium` flag.
- **All state is local** via AsyncStorage — no backend required to test the app end-to-end.

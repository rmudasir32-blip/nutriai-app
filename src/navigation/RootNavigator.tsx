import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppStore } from '../store';
import { colors } from '../theme';
import { RootStackParamList } from './types';

import { SplashScreen } from '../screens/SplashScreen';
import { OnboardingNavigator } from './OnboardingNavigator';
import { MainTabs } from './MainTabs';
import { ScanScreen } from '../screens/scan/ScanScreen';
import { AnalyzingScreen } from '../screens/scan/AnalyzingScreen';
import { AddToMealScreen } from '../screens/scan/AddToMealScreen';
import { MealDetailScreen } from '../screens/plan/MealDetailScreen';
import { SearchFoodsScreen } from '../screens/main/SearchFoodsScreen';
import { WaterIntakeScreen } from '../screens/water/WaterIntakeScreen';
import { CoachScreen } from '../screens/coach/CoachScreen';
import { GroceryScreen } from '../screens/grocery/GroceryScreen';
import { NotificationsScreen } from '../screens/notifications/NotificationsScreen';
import { PremiumScreen } from '../screens/premium/PremiumScreen';
import { AchievementsScreen } from '../screens/achievements/AchievementsScreen';
import { ScanFailedScreen } from '../screens/states/ScanFailedScreen';
import { OfflineScreen } from '../screens/states/OfflineScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.bg,
    card: colors.bg,
    text: colors.text,
    border: colors.border,
    primary: colors.green,
    notification: colors.green,
  },
};

export const RootNavigator: React.FC = () => {
  const hasOnboarded = useAppStore((s) => s.hasOnboarded);

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.bg },
          animation: 'slide_from_right',
        }}
      >
        {!hasOnboarded ? (
          <>
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="Onboarding" component={OnboardingNavigator} />
          </>
        ) : (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="Scan" component={ScanScreen} options={{ animation: 'slide_from_bottom' }} />
            <Stack.Screen name="Analyzing" component={AnalyzingScreen} />
            <Stack.Screen name="AddToMeal" component={AddToMealScreen} />
            <Stack.Screen name="MealDetail" component={MealDetailScreen} />
            <Stack.Screen name="SearchFoods" component={SearchFoodsScreen} />
            <Stack.Screen name="WaterIntake" component={WaterIntakeScreen} />
            <Stack.Screen name="Coach" component={CoachScreen} />
            <Stack.Screen name="Grocery" component={GroceryScreen} />
            <Stack.Screen name="Notifications" component={NotificationsScreen} />
            <Stack.Screen name="Premium" component={PremiumScreen} options={{ presentation: 'modal' }} />
            <Stack.Screen name="Achievements" component={AchievementsScreen} />
            <Stack.Screen name="ScanFailed" component={ScanFailedScreen} />
            <Stack.Screen name="Offline" component={OfflineScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

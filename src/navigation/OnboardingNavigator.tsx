import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from './types';
import { GoalScreen } from '../screens/onboarding/GoalScreen';
import { BodyScreen } from '../screens/onboarding/BodyScreen';
import { ActivityScreen } from '../screens/onboarding/ActivityScreen';
import { DietScreen } from '../screens/onboarding/DietScreen';
import { PlanScreen as PlanReviewScreen } from '../screens/onboarding/PlanScreen';
import { AccountScreen } from '../screens/onboarding/AccountScreen';

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

export const OnboardingNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Goal" component={GoalScreen} />
      <Stack.Screen name="Body" component={BodyScreen} />
      <Stack.Screen name="Activity" component={ActivityScreen} />
      <Stack.Screen name="Diet" component={DietScreen} />
      <Stack.Screen name="Plan" component={PlanReviewScreen} />
      <Stack.Screen name="Account" component={AccountScreen} />
    </Stack.Navigator>
  );
};

import { FoodItem, MealEntry } from '../types';

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Main: undefined;
  Scan: undefined;
  Analyzing: { imageUri?: string };
  AddToMeal: { food: FoodItem };
  MealDetail: { entryId: string };
  SearchFoods: undefined;
  WaterIntake: undefined;
  Coach: undefined;
  Grocery: undefined;
  Notifications: undefined;
  Premium: undefined;
  Achievements: undefined;
  ScanFailed: undefined;
  Offline: undefined;
};

export type TabParamList = {
  Home: undefined;
  ScanTab: undefined;
  Plan: undefined;
  Insights: undefined;
  Profile: undefined;
};

export type OnboardingStackParamList = {
  Goal: undefined;
  Body: undefined;
  Activity: undefined;
  Diet: undefined;
  Plan: undefined;
  Account: undefined;
};

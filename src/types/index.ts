export type Goal = 'lose' | 'gain' | 'maintain';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active';
export type DietPref = 'vegan' | 'vegetarian' | 'keto' | 'high-protein' | 'no-dairy' | 'no-nuts';
export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface UserProfile {
  name: string;
  email?: string;
  avatar?: string;
  goal: Goal;
  age: number;
  heightCm: number;
  weightKg: number;
  activity: ActivityLevel;
  diet: DietPref[];
  allergies?: string;
  // Calculated targets
  dailyCalories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  isPremium: boolean;
  streak: number;
}

export interface FoodItem {
  id: string;
  name: string;
  emoji?: string;
  image?: string;
  kcal: number; // per serving
  protein: number;
  carbs: number;
  fat: number;
  servingSize: number; // grams
  ingredients?: string[];
}

export interface MealEntry {
  id: string;
  food: FoodItem;
  servingSize: number; // chosen grams
  meal: MealType;
  date: string; // ISO date (yyyy-mm-dd)
  time: string; // HH:mm
  note?: string;
}

export interface WaterEntry {
  date: string; // yyyy-mm-dd
  glasses: number;
  goal: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  text: string;
  suggestions?: SuggestedRecipe[];
  ts: number;
}

export interface SuggestedRecipe {
  title: string;
  desc: string;
}

export interface GroceryItem {
  id: string;
  name: string;
  category: 'fruits' | 'proteins' | 'dairy' | 'pantry' | 'fridge';
  checked: boolean;
}

export interface Notification {
  id: string;
  title: string;
  desc?: string;
  time: string;
  icon: string;
  read: boolean;
  group: 'today' | 'yesterday';
}

export interface Achievement {
  id: string;
  title: string;
  icon: string;
  unlocked: boolean;
  desc: string;
}

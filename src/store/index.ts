import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  Achievement,
  ChatMessage,
  GroceryItem,
  MealEntry,
  MealType,
  Notification,
  UserProfile,
  WaterEntry,
} from '../types';
import { SEED_ACHIEVEMENTS, SEED_GROCERY, SEED_NOTIFICATIONS } from '../data/seed';
import { FOOD_DB } from '../data/foods';
import { todayKey } from '../utils/nutrition';

interface AppState {
  hasOnboarded: boolean;
  profile: UserProfile | null;
  meals: MealEntry[];
  water: WaterEntry[];
  chat: ChatMessage[];
  grocery: GroceryItem[];
  notifications: Notification[];
  achievements: Achievement[];

  setOnboarded: (v: boolean) => void;
  setProfile: (p: UserProfile) => void;
  patchProfile: (p: Partial<UserProfile>) => void;
  togglePremium: () => void;

  addMeal: (m: MealEntry) => void;
  updateMeal: (id: string, patch: Partial<MealEntry>) => void;
  removeMeal: (id: string) => void;

  addWater: (ml: number) => void;
  setWaterGoal: (glasses: number) => void;

  addChat: (m: ChatMessage) => void;
  resetChat: () => void;

  toggleGrocery: (id: string) => void;
  addGrocery: (g: GroceryItem) => void;

  markAllNotificationsRead: () => void;
  toggleNotificationRead: (id: string) => void;

  resetApp: () => void;

  // selectors
  todaysMeals: () => MealEntry[];
  todaysCalories: () => number;
  todaysMacros: () => { p: number; c: number; f: number };
  todaysWater: () => WaterEntry;
}

const ML_PER_GLASS = 250;

const seedMeals = (): MealEntry[] => {
  const day = todayKey();
  return [
    {
      id: 'm-seed-1',
      food: FOOD_DB.find((f) => f.id === 'greek-yogurt-berries')!,
      servingSize: 250,
      meal: 'breakfast',
      date: day,
      time: '08:30',
    },
    {
      id: 'm-seed-2',
      food: FOOD_DB.find((f) => f.id === 'grilled-chicken-bowl')!,
      servingSize: 350,
      meal: 'lunch',
      date: day,
      time: '13:00',
    },
    {
      id: 'm-seed-3',
      food: FOOD_DB.find((f) => f.id === 'apple-almonds')!,
      servingSize: 150,
      meal: 'snack',
      date: day,
      time: '16:30',
    },
    {
      id: 'm-seed-4',
      food: FOOD_DB.find((f) => f.id === 'salmon-quinoa')!,
      servingSize: 280,
      meal: 'dinner',
      date: day,
      time: '19:30',
    },
  ];
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      hasOnboarded: false,
      profile: null,
      meals: seedMeals(),
      water: [{ date: todayKey(), glasses: 4, goal: 8 }],
      chat: [],
      grocery: SEED_GROCERY,
      notifications: SEED_NOTIFICATIONS,
      achievements: SEED_ACHIEVEMENTS,

      setOnboarded: (v) => set({ hasOnboarded: v }),
      setProfile: (p) => set({ profile: p }),
      patchProfile: (p) =>
        set((s) => ({ profile: s.profile ? { ...s.profile, ...p } : s.profile })),
      togglePremium: () =>
        set((s) => ({
          profile: s.profile ? { ...s.profile, isPremium: !s.profile.isPremium } : s.profile,
        })),

      addMeal: (m) => set((s) => ({ meals: [m, ...s.meals] })),
      updateMeal: (id, patch) =>
        set((s) => ({ meals: s.meals.map((m) => (m.id === id ? { ...m, ...patch } : m)) })),
      removeMeal: (id) => set((s) => ({ meals: s.meals.filter((m) => m.id !== id) })),

      addWater: (ml) =>
        set((s) => {
          const day = todayKey();
          const existing = s.water.find((w) => w.date === day);
          const glassesAdd = ml / ML_PER_GLASS;
          if (existing) {
            return {
              water: s.water.map((w) =>
                w.date === day ? { ...w, glasses: Math.min(w.goal + 4, w.glasses + glassesAdd) } : w,
              ),
            };
          }
          return { water: [...s.water, { date: day, glasses: glassesAdd, goal: 8 }] };
        }),
      setWaterGoal: (glasses) =>
        set((s) => {
          const day = todayKey();
          const existing = s.water.find((w) => w.date === day);
          if (existing) {
            return { water: s.water.map((w) => (w.date === day ? { ...w, goal: glasses } : w)) };
          }
          return { water: [...s.water, { date: day, glasses: 0, goal: glasses }] };
        }),

      addChat: (m) => set((s) => ({ chat: [...s.chat, m] })),
      resetChat: () => set({ chat: [] }),

      toggleGrocery: (id) =>
        set((s) => ({ grocery: s.grocery.map((g) => (g.id === id ? { ...g, checked: !g.checked } : g)) })),
      addGrocery: (g) => set((s) => ({ grocery: [g, ...s.grocery] })),

      markAllNotificationsRead: () =>
        set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
      toggleNotificationRead: (id) =>
        set((s) => ({
          notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: !n.read } : n)),
        })),

      resetApp: () =>
        set({
          hasOnboarded: false,
          profile: null,
          meals: seedMeals(),
          water: [{ date: todayKey(), glasses: 0, goal: 8 }],
          chat: [],
          grocery: SEED_GROCERY,
          notifications: SEED_NOTIFICATIONS,
          achievements: SEED_ACHIEVEMENTS,
        }),

      todaysMeals: () => {
        const day = todayKey();
        return get().meals.filter((m) => m.date === day);
      },
      todaysCalories: () => {
        const day = todayKey();
        return get()
          .meals.filter((m) => m.date === day)
          .reduce((sum, m) => sum + (m.food.kcal * m.servingSize) / m.food.servingSize, 0);
      },
      todaysMacros: () => {
        const day = todayKey();
        const meals = get().meals.filter((m) => m.date === day);
        let p = 0,
          c = 0,
          f = 0;
        for (const m of meals) {
          const r = m.servingSize / m.food.servingSize;
          p += m.food.protein * r;
          c += m.food.carbs * r;
          f += m.food.fat * r;
        }
        return { p: Math.round(p), c: Math.round(c), f: Math.round(f) };
      },
      todaysWater: () => {
        const day = todayKey();
        const w = get().water.find((x) => x.date === day);
        return w ?? { date: day, glasses: 0, goal: 8 };
      },
    }),
    {
      name: 'nutriai-store-v1',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        hasOnboarded: s.hasOnboarded,
        profile: s.profile,
        meals: s.meals,
        water: s.water,
        chat: s.chat,
        grocery: s.grocery,
        notifications: s.notifications,
        achievements: s.achievements,
      }),
    },
  ),
);

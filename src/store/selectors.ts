import { useMemo } from 'react';
import { MealEntry, WaterEntry } from '../types';
import { useAppStore } from './index';

const todayKey = () => new Date().toISOString().slice(0, 10);

export function useTodaysMeals(): MealEntry[] {
  const meals = useAppStore((s) => s.meals);
  return useMemo(() => {
    const day = todayKey();
    return meals.filter((m) => m.date === day);
  }, [meals]);
}

export function useTodaysCalories(): number {
  const meals = useTodaysMeals();
  return useMemo(
    () =>
      meals.reduce(
        (sum, m) => sum + (m.food.kcal * m.servingSize) / m.food.servingSize,
        0,
      ),
    [meals],
  );
}

export function useTodaysMacros(): { p: number; c: number; f: number } {
  const meals = useTodaysMeals();
  return useMemo(() => {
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
  }, [meals]);
}

export function useTodaysWater(): WaterEntry {
  const water = useAppStore((s) => s.water);
  return useMemo(() => {
    const day = todayKey();
    const w = water.find((x) => x.date === day);
    return w ?? { date: day, glasses: 0, goal: 8 };
  }, [water]);
}

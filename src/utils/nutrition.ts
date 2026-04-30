import { ActivityLevel, Goal } from '../types';

const ACTIVITY_FACTOR: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
};

// Mifflin-St Jeor BMR (assume average sex factor)
export function bmr(weightKg: number, heightCm: number, age: number) {
  return 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
}

export function tdee(weightKg: number, heightCm: number, age: number, activity: ActivityLevel) {
  return bmr(weightKg, heightCm, age) * ACTIVITY_FACTOR[activity];
}

export function targetCalories(
  weightKg: number,
  heightCm: number,
  age: number,
  activity: ActivityLevel,
  goal: Goal,
) {
  const base = tdee(weightKg, heightCm, age, activity);
  const adjusted = goal === 'lose' ? base - 400 : goal === 'gain' ? base + 350 : base;
  return Math.round(adjusted / 10) * 10;
}

export function macroSplit(kcal: number, goal: Goal) {
  // protein/carbs/fat percentage by goal
  const split =
    goal === 'gain'
      ? { p: 0.3, c: 0.45, f: 0.25 }
      : goal === 'lose'
        ? { p: 0.35, c: 0.35, f: 0.3 }
        : { p: 0.3, c: 0.4, f: 0.3 };
  return {
    proteinG: Math.round((kcal * split.p) / 4),
    carbsG: Math.round((kcal * split.c) / 4),
    fatG: Math.round((kcal * split.f) / 9),
  };
}

export function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function todayKey(d: Date = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

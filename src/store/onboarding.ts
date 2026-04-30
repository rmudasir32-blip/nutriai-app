import { create } from 'zustand';
import { ActivityLevel, DietPref, Goal } from '../types';

interface OnboardingDraft {
  goal?: Goal;
  age?: number;
  heightCm?: number;
  weightKg?: number;
  activity?: ActivityLevel;
  diet: DietPref[];
  allergies?: string;
  name?: string;
  email?: string;
  setGoal: (g: Goal) => void;
  setBody: (p: { age?: number; heightCm?: number; weightKg?: number }) => void;
  setActivity: (a: ActivityLevel) => void;
  toggleDiet: (d: DietPref) => void;
  setAllergies: (a: string) => void;
  setAccount: (p: { name?: string; email?: string }) => void;
  reset: () => void;
}

export const useOnboardingDraft = create<OnboardingDraft>((set) => ({
  goal: undefined,
  age: 24,
  heightCm: 175,
  weightKg: 70,
  activity: undefined,
  diet: [],
  allergies: '',
  name: '',
  email: '',
  setGoal: (goal) => set({ goal }),
  setBody: (p) => set(p),
  setActivity: (activity) => set({ activity }),
  toggleDiet: (d) =>
    set((s) => ({ diet: s.diet.includes(d) ? s.diet.filter((x) => x !== d) : [...s.diet, d] })),
  setAllergies: (allergies) => set({ allergies }),
  setAccount: (p) => set(p),
  reset: () =>
    set({
      goal: undefined,
      age: 24,
      heightCm: 175,
      weightKg: 70,
      activity: undefined,
      diet: [],
      allergies: '',
      name: '',
      email: '',
    }),
}));

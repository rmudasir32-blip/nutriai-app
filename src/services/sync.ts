import { supabase, isSupabaseConfigured } from './supabase';
import {
  ChatMessage,
  GroceryItem,
  MealEntry,
  UserProfile,
  WaterEntry,
} from '../types';

function mapRowToProfile(row: any): UserProfile {
  return {
    name: row.name ?? '',
    email: row.email ?? undefined,
    avatar: row.avatar ?? undefined,
    goal: row.goal,
    age: row.age,
    heightCm: row.height_cm,
    weightKg: Number(row.weight_kg),
    activity: row.activity,
    diet: row.diet ?? [],
    allergies: row.allergies ?? undefined,
    dailyCalories: row.daily_calories,
    proteinG: row.protein_g,
    carbsG: row.carbs_g,
    fatG: row.fat_g,
    isPremium: row.is_premium,
    streak: row.streak,
  };
}

function mapProfileToRow(userId: string, p: UserProfile) {
  return {
    id: userId,
    name: p.name,
    email: p.email ?? null,
    avatar: p.avatar ?? null,
    goal: p.goal,
    age: p.age,
    height_cm: p.heightCm,
    weight_kg: p.weightKg,
    activity: p.activity,
    diet: p.diet,
    allergies: p.allergies ?? null,
    daily_calories: p.dailyCalories,
    protein_g: p.proteinG,
    carbs_g: p.carbsG,
    fat_g: p.fatG,
    is_premium: p.isPremium,
    streak: p.streak,
  };
}

function mapRowToMeal(row: any): MealEntry {
  return {
    id: row.id,
    food: row.food,
    servingSize: Number(row.serving_size),
    meal: row.meal,
    date: row.date,
    time: row.time,
    note: row.note ?? undefined,
  };
}

function mapMealToRow(userId: string, m: MealEntry) {
  return {
    id: m.id,
    user_id: userId,
    date: m.date,
    meal: m.meal,
    time: m.time,
    serving_size: m.servingSize,
    note: m.note ?? null,
    food: m.food,
  };
}

// ------------------------------------------------------------------
// Profile
// ------------------------------------------------------------------
export async function fetchProfile(userId: string): Promise<UserProfile | null> {
  if (!isSupabaseConfigured) return null;
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();
  if (error || !data) return null;
  if (!data.goal) return null;
  return mapRowToProfile(data);
}

export async function upsertProfile(userId: string, profile: UserProfile) {
  if (!isSupabaseConfigured) return;
  const row = mapProfileToRow(userId, profile);
  const { error } = await supabase.from('profiles').upsert(row, { onConflict: 'id' });
  if (error) throw error;
}

// ------------------------------------------------------------------
// Meals
// ------------------------------------------------------------------
export async function fetchMeals(userId: string): Promise<MealEntry[]> {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await supabase
    .from('meals')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: false });
  if (error || !data) return [];
  return data.map(mapRowToMeal);
}

export async function upsertMeal(userId: string, meal: MealEntry) {
  if (!isSupabaseConfigured) return;
  const { error } = await supabase.from('meals').upsert(mapMealToRow(userId, meal));
  if (error) throw error;
}

export async function deleteMeal(id: string) {
  if (!isSupabaseConfigured) return;
  await supabase.from('meals').delete().eq('id', id);
}

// ------------------------------------------------------------------
// Water
// ------------------------------------------------------------------
export async function fetchWater(userId: string): Promise<WaterEntry[]> {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await supabase
    .from('water')
    .select('*')
    .eq('user_id', userId);
  if (error || !data) return [];
  return data.map((r) => ({
    date: r.date,
    glasses: Number(r.glasses),
    goal: r.goal,
  }));
}

export async function upsertWater(userId: string, entry: WaterEntry) {
  if (!isSupabaseConfigured) return;
  const { error } = await supabase.from('water').upsert(
    {
      user_id: userId,
      date: entry.date,
      glasses: entry.glasses,
      goal: entry.goal,
    },
    { onConflict: 'user_id,date' },
  );
  if (error) throw error;
}

// ------------------------------------------------------------------
// Chat
// ------------------------------------------------------------------
export async function fetchChat(userId: string): Promise<ChatMessage[]> {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await supabase
    .from('chat_messages')
    .select('*')
    .eq('user_id', userId)
    .order('ts', { ascending: true });
  if (error || !data) return [];
  return data.map((r) => ({
    id: r.id,
    role: r.role,
    text: r.text,
    suggestions: r.suggestions ?? undefined,
    ts: Number(r.ts),
  }));
}

export async function upsertChatMessage(userId: string, msg: ChatMessage) {
  if (!isSupabaseConfigured) return;
  const { error } = await supabase.from('chat_messages').upsert({
    id: msg.id,
    user_id: userId,
    role: msg.role,
    text: msg.text,
    suggestions: msg.suggestions ?? null,
    ts: msg.ts,
  });
  if (error) throw error;
}

// ------------------------------------------------------------------
// Grocery
// ------------------------------------------------------------------
export async function fetchGrocery(userId: string): Promise<GroceryItem[]> {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await supabase
    .from('grocery')
    .select('*')
    .eq('user_id', userId);
  if (error || !data) return [];
  return data.map((r) => ({
    id: r.id,
    name: r.name,
    category: r.category,
    checked: r.checked,
  }));
}

export async function upsertGrocery(userId: string, item: GroceryItem) {
  if (!isSupabaseConfigured) return;
  const { error } = await supabase.from('grocery').upsert({
    id: item.id,
    user_id: userId,
    name: item.name,
    category: item.category,
    checked: item.checked,
  });
  if (error) throw error;
}

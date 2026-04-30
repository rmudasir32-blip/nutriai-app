import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp, CommonActions } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import dayjs from 'dayjs';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { PrimaryButton } from '../../components/PrimaryButton';
import { MiniMacro } from '../../components/MiniMacro';
import { useAppStore } from '../../store';
import { colors, radius } from '../../theme';
import { MealType } from '../../types';
import { RootStackParamList } from '../../navigation/types';
import { todayKey } from '../../utils/nutrition';

const MEAL_TYPES: MealType[] = ['breakfast', 'lunch', 'dinner', 'snack'];

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const guessMeal = (): MealType => {
  const h = new Date().getHours();
  if (h < 11) return 'breakfast';
  if (h < 15) return 'lunch';
  if (h < 18) return 'snack';
  return 'dinner';
};

export const AddToMealScreen: React.FC = () => {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'AddToMeal'>>();
  const { food } = route.params;
  const addMeal = useAppStore((s) => s.addMeal);
  const profile = useAppStore((s) => s.profile);

  const [serving, setServing] = useState(food.servingSize);
  const [meal, setMeal] = useState<MealType>(guessMeal());
  const [note, setNote] = useState('');

  const ratio = serving / food.servingSize;
  const kcal = Math.round(food.kcal * ratio);
  const p = food.protein * ratio;
  const c = food.carbs * ratio;
  const f = food.fat * ratio;

  const submit = () => {
    addMeal({
      id: `m-${Date.now()}`,
      food,
      servingSize: Math.round(serving),
      meal,
      date: todayKey(),
      time: dayjs().format('HH:mm'),
      note: note || undefined,
    });
    nav.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Main' }],
      }),
    );
  };

  return (
    <Screen scroll>
      <Header back title="Add to Meal" />

      <View style={styles.foodCard}>
        <View style={styles.thumb}>
          <Text style={{ fontSize: 30 }}>{food.emoji ?? '🍽️'}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.foodName}>{food.name}</Text>
          <Text style={styles.foodKcal}>{kcal} kcal</Text>
        </View>
      </View>

      <Text style={styles.section}>Serving Size</Text>
      <View style={styles.sliderCard}>
        <Slider
          style={{ width: '100%', height: 36 }}
          minimumValue={Math.max(20, food.servingSize / 4)}
          maximumValue={food.servingSize * 3}
          value={serving}
          onValueChange={setServing}
          minimumTrackTintColor={colors.green}
          maximumTrackTintColor={colors.border}
          thumbTintColor={colors.green}
        />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={styles.muted}>{Math.round(Math.max(20, food.servingSize / 4))} g</Text>
          <Text style={styles.servingValue}>{Math.round(serving)} g</Text>
          <Text style={styles.muted}>{Math.round(food.servingSize * 3)} g</Text>
        </View>
      </View>

      <View style={styles.macroRow}>
        <MiniMacro
          label="Protein"
          value={`${Math.round(p)}g`}
          pct={p / (profile?.proteinG ?? 100)}
          color={colors.protein}
        />
        <MiniMacro
          label="Carbs"
          value={`${Math.round(c)}g`}
          pct={c / (profile?.carbsG ?? 200)}
          color={colors.carbs}
        />
        <MiniMacro
          label="Fat"
          value={`${Math.round(f)}g`}
          pct={f / (profile?.fatG ?? 70)}
          color={colors.fat}
        />
      </View>

      <Text style={styles.section}>Add to</Text>
      <View style={styles.mealRow}>
        {MEAL_TYPES.map((m) => (
          <Pressable
            key={m}
            onPress={() => setMeal(m)}
            style={[styles.mealChip, meal === m && styles.mealChipSel]}
          >
            <Text style={[styles.mealChipLabel, meal === m && { color: '#0B0F0E', fontWeight: '700' }]}>
              {cap(m)}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.section}>Time</Text>
      <View style={styles.timeRow}>
        <Ionicons name="time-outline" size={18} color={colors.green} />
        <Text style={styles.timeText}>Today, {dayjs().format('h:mm A')}</Text>
      </View>

      <Text style={styles.section}>Add Note (optional)</Text>
      <View style={styles.noteWrap}>
        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder="e.g. post-workout meal"
          placeholderTextColor={colors.textPlaceholder}
          style={{ color: colors.text, fontSize: 14, padding: 0 }}
        />
      </View>

      <View style={{ height: 24 }} />
      <PrimaryButton label={`Add to ${cap(meal)} (+${kcal} kcal)`} onPress={submit} />
    </Screen>
  );
};

const styles = StyleSheet.create({
  foodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    marginTop: 6,
  },
  thumb: {
    width: 60,
    height: 60,
    borderRadius: 14,
    backgroundColor: colors.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  foodName: { color: colors.text, fontWeight: '700', fontSize: 16 },
  foodKcal: { color: colors.green, fontWeight: '700', marginTop: 4, fontSize: 14 },
  section: { color: colors.textMuted, fontSize: 12, letterSpacing: 0.4, textTransform: 'uppercase', marginTop: 18, marginBottom: 8 },
  sliderCard: {
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  servingValue: { color: colors.text, fontWeight: '700' },
  muted: { color: colors.textDim, fontSize: 12 },
  macroRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
  mealRow: { flexDirection: 'row', gap: 8 },
  mealChip: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: radius.md,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  mealChipSel: { backgroundColor: colors.green, borderColor: colors.green },
  mealChipLabel: { color: colors.text, fontSize: 13, fontWeight: '600' },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  timeText: { color: colors.text, fontSize: 14 },
  noteWrap: {
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
});

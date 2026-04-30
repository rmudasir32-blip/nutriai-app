import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, Layout } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { useAppStore } from '../../store';
import { useTodaysMeals, useTodaysCalories } from '../../store/selectors';
import { colors, radius, typography } from '../../theme';
import { MealEntry, MealType } from '../../types';
import { RootStackParamList } from '../../navigation/types';

type Tab = 'Day' | 'Week' | 'Month';
const TABS: Tab[] = ['Day', 'Week', 'Month'];
const MEAL_ORDER: MealType[] = ['breakfast', 'lunch', 'snack', 'dinner'];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const PlanScreen: React.FC = () => {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [tab, setTab] = useState<Tab>('Day');
  const meals = useTodaysMeals();
  const profile = useAppStore((s) => s.profile);
  const consumed = useTodaysCalories();

  const grouped: Record<MealType, MealEntry[]> = {
    breakfast: [],
    lunch: [],
    snack: [],
    dinner: [],
  };
  for (const m of meals) grouped[m.meal].push(m);

  const totalKcalForMeal = (entries: MealEntry[]) =>
    entries.reduce((s, e) => s + (e.food.kcal * e.servingSize) / e.food.servingSize, 0);

  return (
    <Screen scroll>
      <Header title="Meal Plan" />

      <View style={styles.tabs}>
        {TABS.map((t) => (
          <Pressable
            key={t}
            onPress={() => setTab(t)}
            style={[styles.tab, tab === t && styles.tabActive]}
          >
            <Text style={[styles.tabLabel, tab === t && { color: '#0B0F0E' }]}>{t}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.summary}>
        <View style={{ flex: 1 }}>
          <Text style={styles.summaryDate}>Today, {new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</Text>
          <Text style={styles.summaryTotal}>
            Total {Math.round(consumed)} / {profile?.dailyCalories ?? 2100} kcal
          </Text>
        </View>
        <Pressable onPress={() => nav.navigate('SearchFoods')} style={styles.addBtn}>
          <Ionicons name="add" size={18} color="#0B0F0E" />
        </Pressable>
      </View>

      {tab === 'Day' ? (
        <Animated.View entering={FadeIn.duration(300)} style={{ gap: 16, marginTop: 18 }}>
          {MEAL_ORDER.map((m, sectionIdx) => {
            const entries = grouped[m];
            const total = Math.round(totalKcalForMeal(entries));
            return (
              <Animated.View
                key={m}
                entering={FadeInDown.delay(sectionIdx * 60).duration(450)}
                layout={Layout.springify()}
              >
                <View style={styles.sectionHeader}>
                  <Text style={typography.h3}>{cap(m)}</Text>
                  <Text style={styles.sectionKcal}>{total} kcal</Text>
                </View>
                {entries.length === 0 ? (
                  <Pressable
                    onPress={() => nav.navigate('SearchFoods')}
                    style={styles.emptyMeal}
                  >
                    <Ionicons name="add-circle-outline" size={20} color={colors.green} />
                    <Text style={styles.emptyText}>Add {m}</Text>
                  </Pressable>
                ) : (
                  entries.map((e) => (
                    <Pressable
                      key={e.id}
                      style={styles.entry}
                      onPress={() => nav.navigate('MealDetail', { entryId: e.id })}
                    >
                      <View style={styles.thumb}>
                        <Text style={{ fontSize: 24 }}>{e.food.emoji ?? '🍽️'}</Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.entryName}>{e.food.name}</Text>
                        <Text style={styles.entryMeta}>
                          {Math.round((e.food.kcal * e.servingSize) / e.food.servingSize)} kcal · {e.time}
                        </Text>
                      </View>
                      <Ionicons name="chevron-forward" size={18} color={colors.textDim} />
                    </Pressable>
                  ))
                )}
              </Animated.View>
            );
          })}
        </Animated.View>
      ) : (
        <Animated.View entering={FadeIn.duration(300)} style={styles.placeholder}>
          <Ionicons name="calendar" size={36} color={colors.textDim} />
          <Text style={[typography.h3, { marginTop: 12 }]}>{tab} view</Text>
          <Text style={styles.muted}>
            {tab === 'Week' ? 'Weekly meal grouping coming soon' : 'Monthly overview coming soon'}
          </Text>
        </Animated.View>
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  tabs: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: radius.pill,
    padding: 4,
    gap: 4,
    marginTop: 6,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: radius.pill },
  tabActive: { backgroundColor: colors.green },
  tabLabel: { color: colors.textMuted, fontWeight: '600', fontSize: 13 },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: radius.lg,
    marginTop: 16,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  summaryDate: { color: colors.text, fontWeight: '700' },
  summaryTotal: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  addBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  sectionKcal: { color: colors.green, fontWeight: '700', fontSize: 13 },
  emptyMeal: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    borderStyle: 'dashed',
  },
  emptyText: { color: colors.green, fontWeight: '600' },
  entry: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    padding: 12,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    marginBottom: 8,
  },
  thumb: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  entryName: { color: colors.text, fontWeight: '600' },
  entryMeta: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  placeholder: {
    backgroundColor: colors.card,
    padding: 28,
    alignItems: 'center',
    borderRadius: radius.lg,
    marginTop: 18,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  muted: { color: colors.textMuted, fontSize: 13, marginTop: 4 },
});

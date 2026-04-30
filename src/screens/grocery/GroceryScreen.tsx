import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { PrimaryButton } from '../../components/PrimaryButton';
import { useAppStore } from '../../store';
import { colors, radius, typography } from '../../theme';
import { GroceryItem } from '../../types';

type Filter = 'All' | 'Pantry' | 'Fridge';
const FILTERS: Filter[] = ['All', 'Pantry', 'Fridge'];

const SECTIONS: { title: string; categories: GroceryItem['category'][] }[] = [
  { title: 'Fruits & Vegetables', categories: ['fruits'] },
  { title: 'Proteins', categories: ['proteins'] },
  { title: 'Dairy & Pantry', categories: ['dairy', 'pantry', 'fridge'] },
];

export const GroceryScreen: React.FC = () => {
  const items = useAppStore((s) => s.grocery);
  const toggle = useAppStore((s) => s.toggleGrocery);
  const [filter, setFilter] = useState<Filter>('All');

  const filtered = items.filter((i) => {
    if (filter === 'All') return true;
    if (filter === 'Pantry') return i.category === 'pantry' || i.category === 'dairy';
    return i.category === 'fruits' || i.category === 'fridge' || i.category === 'proteins';
  });

  return (
    <Screen scroll>
      <Header back title="Grocery List" />

      <View style={styles.tabs}>
        {FILTERS.map((f) => (
          <Pressable
            key={f}
            onPress={() => setFilter(f)}
            style={[styles.tab, filter === f && styles.tabActive]}
          >
            <Text style={[styles.tabLabel, filter === f && { color: '#0B0F0E' }]}>{f}</Text>
          </Pressable>
        ))}
      </View>

      {SECTIONS.map((sec) => {
        const list = filtered.filter((i) => sec.categories.includes(i.category));
        if (list.length === 0) return null;
        return (
          <View key={sec.title} style={{ marginTop: 18 }}>
            <Text style={[typography.h3, { fontSize: 14, color: colors.textMuted, marginBottom: 8 }]}>
              {sec.title}
            </Text>
            <View style={{ gap: 8 }}>
              {list.map((it) => (
                <Animated.View key={it.id} entering={FadeIn}>
                  <Pressable
                    onPress={() => {
                      Haptics.selectionAsync().catch(() => {});
                      toggle(it.id);
                    }}
                    style={styles.row}
                  >
                    <View style={[styles.check, it.checked && styles.checked]}>
                      {it.checked && <Ionicons name="checkmark" size={14} color="#0B0F0E" />}
                    </View>
                    <Text style={[styles.itemName, it.checked && styles.struck]}>{it.name}</Text>
                    <Ionicons name="chevron-forward" size={16} color={colors.textDim} />
                  </Pressable>
                </Animated.View>
              ))}
            </View>
          </View>
        );
      })}

      <View style={{ height: 24 }} />
      <PrimaryButton label="Order from Instacart" onPress={() => {}} />
      <Text style={styles.hint}>Get it delivered to your door</Text>
    </Screen>
  );
};

const styles = StyleSheet.create({
  tabs: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: radius.pill,
    padding: 4,
    marginTop: 8,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: radius.pill },
  tabActive: { backgroundColor: colors.green },
  tabLabel: { color: colors.textMuted, fontWeight: '600', fontSize: 13 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  check: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checked: { backgroundColor: colors.green, borderColor: colors.green },
  itemName: { color: colors.text, flex: 1, fontWeight: '500' },
  struck: { color: colors.textDim, textDecorationLine: 'line-through' },
  hint: { color: colors.textMuted, textAlign: 'center', marginTop: 10, fontSize: 12 },
});

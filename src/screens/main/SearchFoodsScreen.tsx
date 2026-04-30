import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { FOOD_DB } from '../../data/foods';
import { colors, radius } from '../../theme';
import { RootStackParamList } from '../../navigation/types';

const POPULAR = ['grilled-chicken-bowl', 'rice', 'avocado', 'greek-yogurt', 'oatmeal'];
const RECENT = ['apple', 'chicken', 'rice', 'banana'];

export const SearchFoodsScreen: React.FC = () => {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return FOOD_DB.filter((f) => f.name.toLowerCase().includes(q));
  }, [query]);

  const renderRow = (id: string) => {
    const f = FOOD_DB.find((x) => x.id === id);
    if (!f) return null;
    return (
      <Pressable
        key={f.id}
        style={styles.row}
        onPress={() => nav.replace('AddToMeal', { food: f })}
      >
        <View style={styles.thumb}>
          <Text style={{ fontSize: 22 }}>{f.emoji}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{f.name}</Text>
          <Text style={styles.kcal}>{f.kcal} kcal</Text>
        </View>
        <Pressable hitSlop={10}>
          <View style={styles.add}>
            <Ionicons name="add" size={16} color={colors.green} />
          </View>
        </Pressable>
      </Pressable>
    );
  };

  return (
    <Screen>
      <Header back title="Search Foods" />
      <View style={styles.searchWrap}>
        <Ionicons name="search" size={18} color={colors.textMuted} />
        <TextInput
          autoFocus
          value={query}
          onChangeText={setQuery}
          placeholder="Search for foods..."
          placeholderTextColor={colors.textPlaceholder}
          style={styles.input}
        />
      </View>

      <Animated.View entering={FadeIn.duration(300)} style={{ marginTop: 16, gap: 10 }}>
        {query.trim() ? (
          <>
            <Text style={styles.sectionTitle}>Results</Text>
            {results.length === 0 ? (
              <Text style={styles.muted}>No foods match "{query}"</Text>
            ) : (
              results.map((f) => renderRow(f.id))
            )}
          </>
        ) : (
          <>
            <Text style={styles.sectionTitle}>Recent</Text>
            <View style={styles.chips}>
              {RECENT.map((id) => {
                const f = FOOD_DB.find((x) => x.id === id);
                if (!f) return null;
                return (
                  <Pressable
                    key={id}
                    style={styles.chip}
                    onPress={() => nav.replace('AddToMeal', { food: f })}
                  >
                    <Text style={{ fontSize: 16, marginRight: 6 }}>{f.emoji}</Text>
                    <Text style={styles.chipLabel}>{f.name}</Text>
                  </Pressable>
                );
              })}
            </View>
            <Text style={[styles.sectionTitle, { marginTop: 16 }]}>Popular</Text>
            {POPULAR.map(renderRow)}
          </>
        )}
      </Animated.View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.card,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  input: { flex: 1, color: colors.text, fontSize: 15 },
  sectionTitle: { color: colors.textMuted, fontSize: 12, letterSpacing: 0.4, textTransform: 'uppercase' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    padding: 12,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  thumb: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { color: colors.text, fontWeight: '600', fontSize: 14 },
  kcal: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  add: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.green + '60',
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  chipLabel: { color: colors.text, fontSize: 13 },
  muted: { color: colors.textMuted, padding: 16, textAlign: 'center' },
});

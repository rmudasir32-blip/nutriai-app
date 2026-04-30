import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../theme';
import { MealEntry } from '../types';

interface Props {
  entry: MealEntry;
  onPress?: () => void;
}

export const MealRow: React.FC<Props> = ({ entry, onPress }) => {
  const ratio = entry.servingSize / entry.food.servingSize;
  const kcal = Math.round(entry.food.kcal * ratio);

  return (
    <Pressable onPress={onPress} style={styles.row}>
      <View style={styles.thumb}>
        <Text style={styles.emoji}>{entry.food.emoji ?? '🍽️'}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.label}>{cap(entry.meal)}</Text>
        <Text style={styles.title} numberOfLines={1}>
          {entry.food.name}
        </Text>
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <Text style={styles.kcal}>{kcal} kcal</Text>
        <Ionicons name="chevron-forward" size={16} color={colors.textDim} />
      </View>
    </Pressable>
  );
};

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 12,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    gap: 12,
  },
  thumb: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: colors.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 26 },
  label: { color: colors.textDim, fontSize: 11, letterSpacing: 0.4, textTransform: 'uppercase' },
  title: { color: colors.text, fontSize: 15, fontWeight: '600', marginTop: 2 },
  kcal: { color: colors.green, fontWeight: '700', fontSize: 14, marginBottom: 4 },
});

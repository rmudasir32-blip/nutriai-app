import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { MiniMacro } from '../../components/MiniMacro';
import { useAppStore } from '../../store';
import { colors, radius, typography } from '../../theme';
import { RootStackParamList } from '../../navigation/types';

export const MealDetailScreen: React.FC = () => {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'MealDetail'>>();
  const { entryId } = route.params;
  const meal = useAppStore((s) => s.meals.find((m) => m.id === entryId));
  const removeMeal = useAppStore((s) => s.removeMeal);
  const profile = useAppStore((s) => s.profile);

  if (!meal) {
    return (
      <Screen>
        <Header back title="Meal" />
        <Text style={{ color: colors.textMuted, textAlign: 'center', marginTop: 40 }}>
          Meal not found
        </Text>
      </Screen>
    );
  }

  const ratio = meal.servingSize / meal.food.servingSize;
  const kcal = Math.round(meal.food.kcal * ratio);
  const p = meal.food.protein * ratio;
  const c = meal.food.carbs * ratio;
  const f = meal.food.fat * ratio;

  return (
    <Screen scroll noPadding>
      <View style={{ paddingHorizontal: 20 }}>
        <Header
          back
          right={
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Pressable hitSlop={10} style={styles.iconBtn}>
                <Ionicons name="ellipsis-horizontal" size={18} color={colors.text} />
              </Pressable>
            </View>
          }
        />
      </View>
      <Animated.View entering={FadeIn.duration(400)} style={styles.heroWrap}>
        <LinearGradient
          colors={[colors.greenGlow, 'transparent']}
          style={styles.heroGlow}
        />
        <View style={styles.heroBox}>
          <Text style={{ fontSize: 80 }}>{meal.food.emoji ?? '🍽️'}</Text>
        </View>
      </Animated.View>

      <View style={{ paddingHorizontal: 20 }}>
        <Animated.View entering={FadeInDown.delay(100).duration(450)} style={styles.titleRow}>
          <View style={{ flex: 1 }}>
            <Text style={typography.h2}>{meal.food.name}</Text>
            <Text style={styles.kcalText}>{kcal} kcal</Text>
          </View>
          <Pressable hitSlop={10} style={styles.iconBtn}>
            <Ionicons name="create-outline" size={18} color={colors.text} />
          </Pressable>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(180).duration(450)} style={styles.macroRow}>
          <MiniMacro label="Protein" value={`${Math.round(p)}g`} pct={p / (profile?.proteinG ?? 100)} color={colors.protein} />
          <MiniMacro label="Carbs" value={`${Math.round(c)}g`} pct={c / (profile?.carbsG ?? 200)} color={colors.carbs} />
          <MiniMacro label="Fat" value={`${Math.round(f)}g`} pct={f / (profile?.fatG ?? 70)} color={colors.fat} />
        </Animated.View>

        {meal.food.ingredients?.length ? (
          <Animated.View entering={FadeInDown.delay(240).duration(450)} style={styles.section}>
            <Text style={typography.h3}>Ingredients</Text>
            <View style={styles.ingredients}>
              {meal.food.ingredients.map((ing) => (
                <View key={ing} style={styles.ingredientRow}>
                  <View style={styles.bullet} />
                  <Text style={styles.ingredientText}>{ing}</Text>
                </View>
              ))}
            </View>
          </Animated.View>
        ) : null}

        <View style={styles.actionRow}>
          <Pressable style={styles.actionBtn}>
            <Ionicons name="resize" size={18} color={colors.text} />
            <Text style={styles.actionLabel}>Edit Portion</Text>
          </Pressable>
          <Pressable style={styles.actionBtn} onPress={() => nav.navigate('SearchFoods')}>
            <Ionicons name="swap-horizontal" size={18} color={colors.text} />
            <Text style={styles.actionLabel}>Swap Meal</Text>
          </Pressable>
          <Pressable
            style={[styles.actionBtn, { backgroundColor: '#3a1717', borderColor: '#5a2222' }]}
            onPress={() => {
              Alert.alert('Delete meal?', 'This will remove the meal from your log.', [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Delete',
                  style: 'destructive',
                  onPress: () => {
                    removeMeal(entryId);
                    nav.goBack();
                  },
                },
              ]);
            }}
          >
            <Ionicons name="trash" size={18} color={colors.danger} />
            <Text style={[styles.actionLabel, { color: colors.danger }]}>Delete</Text>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  heroWrap: { alignItems: 'center', paddingVertical: 12 },
  heroGlow: { position: 'absolute', width: 260, height: 260, borderRadius: 130, top: -40 },
  heroBox: {
    width: 200,
    height: 180,
    borderRadius: radius.xl,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', marginTop: 16 },
  kcalText: { color: colors.green, fontWeight: '700', marginTop: 4 },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  macroRow: { flexDirection: 'row', gap: 10, marginTop: 16 },
  section: { marginTop: 24 },
  ingredients: { marginTop: 10, gap: 8 },
  ingredientRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  bullet: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.green },
  ingredientText: { color: colors.text, fontSize: 14 },
  actionRow: { flexDirection: 'row', gap: 8, marginTop: 28 },
  actionBtn: {
    flex: 1,
    backgroundColor: colors.card,
    paddingVertical: 12,
    borderRadius: radius.md,
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  actionLabel: { color: colors.text, fontSize: 12, fontWeight: '600' },
});

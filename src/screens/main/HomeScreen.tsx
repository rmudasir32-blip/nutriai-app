import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Screen } from '../../components/Screen';
import { CalorieRing } from '../../components/CalorieRing';
import { MiniMacro } from '../../components/MiniMacro';
import { MealRow } from '../../components/MealRow';
import { useAppStore } from '../../store';
import {
  useTodaysMeals,
  useTodaysCalories,
  useTodaysMacros,
  useTodaysWater,
} from '../../store/selectors';
import { colors, radius, typography } from '../../theme';
import { RootStackParamList } from '../../navigation/types';

export const HomeScreen: React.FC = () => {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const profile = useAppStore((s) => s.profile);
  const meals = useTodaysMeals();
  const consumed = useTodaysCalories();
  const macros = useTodaysMacros();
  const water = useTodaysWater();

  if (!profile) return null;

  return (
    <Screen scroll>
      <Animated.View entering={FadeInDown.duration(500)} style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <View style={styles.avatar}>
            <Text style={{ fontSize: 22 }}>{(profile.name || 'A')[0].toUpperCase()}</Text>
          </View>
          <View>
            <Text style={styles.greeting}>Good Morning,</Text>
            <Text style={styles.name}>{profile.name.split(' ')[0]} 👋</Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <Pressable
            style={styles.iconBtn}
            onPress={() => nav.navigate('WaterIntake')}
            hitSlop={6}
          >
            <Ionicons name="water" size={18} color={colors.water} />
          </Pressable>
          <Pressable
            style={styles.iconBtn}
            onPress={() => nav.navigate('Notifications')}
            hitSlop={6}
          >
            <Ionicons name="notifications" size={18} color={colors.text} />
            <View style={styles.notifDot} />
          </Pressable>
          <Pressable
            style={[styles.iconBtn, { backgroundColor: colors.green }]}
            onPress={() => nav.navigate('SearchFoods')}
            hitSlop={6}
          >
            <Ionicons name="add" size={20} color="#0B0F0E" />
          </Pressable>
        </View>
      </Animated.View>

      <Animated.View entering={FadeIn.delay(120).duration(700)} style={styles.ringCard}>
        <CalorieRing consumed={Math.round(consumed)} goal={profile.dailyCalories} size={200} stroke={14} />
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(220).duration(500)} style={styles.macroRow}>
        <MiniMacro
          label="Protein"
          value={`${macros.p}g`}
          pct={macros.p / profile.proteinG}
          color={colors.protein}
        />
        <MiniMacro
          label="Carbs"
          value={`${macros.c}g`}
          pct={macros.c / profile.carbsG}
          color={colors.carbs}
        />
        <MiniMacro
          label="Fat"
          value={`${macros.f}g`}
          pct={macros.f / profile.fatG}
          color={colors.fat}
        />
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(280).duration(500)} style={styles.section}>
        <View style={styles.sectionHead}>
          <Text style={typography.h3}>Today's Meals</Text>
          <Pressable onPress={() => nav.navigate('Main' as never)}>
            <Text style={styles.linkText}>See all</Text>
          </Pressable>
        </View>
        <View style={{ gap: 10 }}>
          {meals.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyText}>No meals logged yet. Tap + or scan to start.</Text>
            </View>
          ) : (
            meals.map((m) => (
              <MealRow
                key={m.id}
                entry={m}
                onPress={() => nav.navigate('MealDetail', { entryId: m.id })}
              />
            ))
          )}
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(340).duration(500)} style={styles.section}>
        <View style={styles.quickGrid}>
          <Pressable style={styles.quick} onPress={() => nav.navigate('Coach')}>
            <Ionicons name="sparkles" size={20} color={colors.green} />
            <Text style={styles.quickLabel}>AI Coach</Text>
          </Pressable>
          <Pressable style={styles.quick} onPress={() => nav.navigate('WaterIntake')}>
            <Ionicons name="water" size={20} color={colors.water} />
            <Text style={styles.quickLabel}>Water {Math.floor(water.glasses)}/{water.goal}</Text>
          </Pressable>
          <Pressable style={styles.quick} onPress={() => nav.navigate('Grocery')}>
            <Ionicons name="cart" size={20} color={colors.warn} />
            <Text style={styles.quickLabel}>Grocery</Text>
          </Pressable>
          <Pressable style={styles.quick} onPress={() => nav.navigate('Achievements')}>
            <Ionicons name="trophy" size={20} color={colors.premiumGold} />
            <Text style={styles.quickLabel}>Achievements</Text>
          </Pressable>
        </View>
      </Animated.View>

      {!profile.isPremium && (
        <Animated.View entering={FadeInDown.delay(420).duration(500)}>
          <Pressable style={styles.premiumBanner} onPress={() => nav.navigate('Premium')}>
            <View style={{ flex: 1 }}>
              <Text style={styles.premiumTitle}>Unlock NutriAI Premium</Text>
              <Text style={styles.premiumDesc}>AI meal plans, advanced analytics & more</Text>
            </View>
            <View style={styles.premiumCta}>
              <Text style={styles.premiumCtaText}>Try free</Text>
            </View>
          </Pressable>
        </Animated.View>
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
    paddingBottom: 16,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  greeting: { color: colors.textMuted, fontSize: 13 },
  name: { color: colors.text, fontSize: 17, fontWeight: '700' },
  headerRight: { flexDirection: 'row', gap: 8 },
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
  notifDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.green,
    borderWidth: 1.5,
    borderColor: colors.card,
  },
  ringCard: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    paddingVertical: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  macroRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
  section: { marginTop: 24 },
  sectionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  linkText: { color: colors.green, fontWeight: '600', fontSize: 13 },
  empty: {
    backgroundColor: colors.card,
    padding: 24,
    borderRadius: radius.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  emptyText: { color: colors.textMuted, textAlign: 'center', fontSize: 13 },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  quick: {
    flexBasis: '48%',
    flexGrow: 1,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  quickLabel: { color: colors.text, fontWeight: '600', fontSize: 13 },
  premiumBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: radius.lg,
    marginTop: 18,
    borderWidth: 1,
    borderColor: colors.premiumGold + '50',
    gap: 12,
  },
  premiumTitle: { color: colors.text, fontWeight: '700', fontSize: 14 },
  premiumDesc: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  premiumCta: {
    backgroundColor: colors.premiumGold,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  premiumCtaText: { color: '#0B0F0E', fontWeight: '700', fontSize: 12 },
});

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { useAppStore } from '../../store';
import { useTodaysWater } from '../../store/selectors';
import { colors, radius, typography } from '../../theme';

const WEEK = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

// JS Date.getDay() returns 0=Sun, 1=Mon, …, 6=Sat.
// WEEK is Mon…Sun, so map: Mon→0, Tue→1, …, Sun→6.
const todayWeekIndex = () => (new Date().getDay() + 6) % 7;

export const WaterIntakeScreen: React.FC = () => {
  const water = useTodaysWater();
  const addWater = useAppStore((s) => s.addWater);

  const glasses = Math.floor(water.glasses);
  const ml = Math.round(glasses * 250);
  const todayIdx = todayWeekIndex();

  const onAdd = (mlAdd: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    addWater(mlAdd);
  };

  return (
    <Screen scroll>
      <Header back title="Water Intake" />

      <Animated.View entering={FadeIn.duration(500)} style={styles.glassWrap}>
        <View style={styles.glassOuter}>
          <Animated.View
            style={[
              styles.glassFill,
              { height: `${Math.min(100, (water.glasses / water.goal) * 100)}%` },
            ]}
          />
          <View style={styles.glassContent} pointerEvents="none">
            <Ionicons name="water" size={28} color={colors.water} />
            <Text style={styles.glassValue}>{glasses}</Text>
            <Text style={styles.glassUnit}>/ {water.goal}</Text>
            <Text style={styles.glassMl}>Glasses</Text>
          </View>
        </View>
        <Text style={styles.mlText}>{ml} ml today</Text>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(120).duration(500)} style={styles.btnRow}>
        <Pressable style={styles.addBtn} onPress={() => onAdd(250)}>
          <Ionicons name="add" size={18} color={colors.water} />
          <Text style={styles.addBtnLabel}>+250 ml</Text>
        </Pressable>
        <Pressable style={styles.addBtn} onPress={() => onAdd(500)}>
          <Ionicons name="add" size={18} color={colors.water} />
          <Text style={styles.addBtnLabel}>+500 ml</Text>
        </Pressable>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(180).duration(500)} style={styles.weekCard}>
        <Text style={[typography.bodyStrong, { marginBottom: 14 }]}>Today</Text>
        <View style={styles.week}>
          {WEEK.map((d, i) => {
            const today = i === todayIdx;
            const filled = today ? glasses : Math.min(8, Math.max(2, 5 + ((i * 2) % 4)));
            return (
              <View key={`${d}-${i}`} style={{ alignItems: 'center', gap: 6 }}>
                <View
                  style={[
                    styles.dayPill,
                    today && { borderColor: colors.water, borderWidth: 2 },
                  ]}
                >
                  <View
                    style={[
                      styles.dayFill,
                      { height: `${(filled / 8) * 100}%` },
                    ]}
                  />
                </View>
                <Text style={[styles.dayLabel, today && { color: colors.water }]}>{d}</Text>
              </View>
            );
          })}
        </View>
      </Animated.View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  glassWrap: { alignItems: 'center', marginTop: 10 },
  glassOuter: {
    width: 180,
    height: 220,
    borderRadius: 100,
    backgroundColor: colors.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    justifyContent: 'flex-end',
  },
  glassFill: {
    backgroundColor: colors.water + '40',
    width: '100%',
    borderTopWidth: 2,
    borderTopColor: colors.water,
  },
  glassContent: {
    position: 'absolute',
    inset: 0 as never,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glassValue: { color: colors.text, fontSize: 56, fontWeight: '800', letterSpacing: -1, marginTop: 4 },
  glassUnit: { color: colors.textMuted, fontSize: 14, fontWeight: '600' },
  glassMl: { color: colors.textDim, marginTop: 4, fontSize: 12 },
  mlText: { color: colors.textMuted, marginTop: 12, fontSize: 13 },
  btnRow: { flexDirection: 'row', gap: 10, marginTop: 20 },
  addBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.card,
    paddingVertical: 14,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.water + '40',
  },
  addBtnLabel: { color: colors.water, fontWeight: '700', fontSize: 14 },
  weekCard: {
    marginTop: 20,
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  week: { flexDirection: 'row', justifyContent: 'space-between' },
  dayPill: {
    width: 22,
    height: 64,
    borderRadius: 11,
    backgroundColor: colors.bgElev,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  dayFill: { width: '100%', backgroundColor: colors.water },
  dayLabel: { color: colors.textMuted, fontSize: 12 },
});

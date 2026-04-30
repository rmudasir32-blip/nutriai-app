import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import Svg, { Path, Defs, LinearGradient, Stop, Circle } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { useAppStore } from '../../store';
import { useTodaysCalories } from '../../store/selectors';
import { colors, radius, typography } from '../../theme';

const W = 320;
const H = 110;

const buildPath = (data: number[]) => {
  if (data.length === 0) return '';
  const max = Math.max(...data, 1);
  const stepX = W / (data.length - 1);
  const points = data.map((v, i) => [i * stepX, H - (v / max) * H * 0.85 - 8]);
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length; i++) {
    const [px, py] = points[i - 1];
    const [cx, cy] = points[i];
    const midX = (px + cx) / 2;
    d += ` Q ${midX} ${py}, ${midX} ${(py + cy) / 2} T ${cx} ${cy}`;
  }
  return d;
};

const buildAreaPath = (data: number[]) => {
  return `${buildPath(data)} L ${W} ${H} L 0 ${H} Z`;
};

export const InsightsScreen: React.FC = () => {
  const profile = useAppStore((s) => s.profile);
  const consumed = useTodaysCalories();

  // simple synthetic week data
  const week = [1900, 2050, 1820, 1750, 2100, 1980, Math.round(consumed) || 1800];

  const score = Math.min(100, Math.round((consumed / (profile?.dailyCalories ?? 2000)) * 100));

  return (
    <Screen scroll>
      <Header title="Progress" />

      <Animated.View entering={FadeIn.duration(400)} style={styles.scoreCard}>
        <View style={{ flex: 1 }}>
          <Text style={styles.scoreLabel}>Nutrition Score</Text>
          <Text style={styles.scoreValue}>{score}<Text style={styles.scoreOf}>/100</Text></Text>
          <Text style={styles.scoreSub}>Great job! You're on the right track.</Text>
        </View>
        <View style={styles.scoreFace}>
          <Ionicons name="happy" size={56} color={colors.green} />
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(100).duration(450)} style={styles.chartCard}>
        <View style={styles.cardHead}>
          <Text style={typography.h3}>Calories This Week</Text>
          <Text style={[styles.muted, { color: colors.green }]}>+5%</Text>
        </View>
        <View style={{ alignItems: 'center', marginTop: 12 }}>
          <Svg width={W} height={H}>
            <Defs>
              <LinearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={colors.green} stopOpacity="0.45" />
                <Stop offset="1" stopColor={colors.green} stopOpacity="0" />
              </LinearGradient>
            </Defs>
            <Path d={buildAreaPath(week)} fill="url(#lineGrad)" />
            <Path d={buildPath(week)} stroke={colors.green} strokeWidth={2.5} fill="transparent" />
            {week.map((v, i) => {
              const max = Math.max(...week);
              const x = (W / (week.length - 1)) * i;
              const y = H - (v / max) * H * 0.85 - 8;
              return <Circle key={i} cx={x} cy={y} r={3} fill={colors.green} />;
            })}
          </Svg>
          <View style={styles.daysRow}>
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <Text key={`${d}${i}`} style={styles.dayLabel}>{d}</Text>
            ))}
          </View>
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(180).duration(450)} style={styles.statRow}>
        <Stat label="Calorie Consistency" value="Good" desc="80% of the time" tone="good" icon="speedometer" />
        <Stat label="Macro Balance" value="Needs Improvement" desc="Try to eat more protein" tone="warn" icon="pie-chart" />
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(240).duration(450)} style={styles.topNutrient}>
        <Ionicons name="flame" size={20} color={colors.warn} />
        <View style={{ flex: 1 }}>
          <Text style={styles.tnLabel}>Top Nutrient</Text>
          <Text style={styles.tnTitle}>Protein</Text>
          <Text style={styles.tnDesc}>You're doing great!</Text>
        </View>
      </Animated.View>
    </Screen>
  );
};

const Stat: React.FC<{
  label: string;
  value: string;
  desc: string;
  tone: 'good' | 'warn';
  icon: keyof typeof Ionicons.glyphMap;
}> = ({ label, value, desc, tone, icon }) => {
  const color = tone === 'good' ? colors.green : colors.warn;
  return (
    <View style={styles.statCard}>
      <View style={styles.statHead}>
        <View style={{ flex: 1 }}>
          <Text style={styles.statLabel}>{label}</Text>
          <Text style={[styles.statValue, { color }]}>{value}</Text>
        </View>
        <Ionicons name={icon} size={22} color={color} />
      </View>
      <Text style={styles.statDesc}>{desc}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  scoreCard: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    padding: 18,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    alignItems: 'center',
    marginTop: 6,
  },
  scoreLabel: { color: colors.textMuted, fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.4 },
  scoreValue: { color: colors.text, fontSize: 38, fontWeight: '800', marginTop: 4 },
  scoreOf: { color: colors.textMuted, fontSize: 16 },
  scoreSub: { color: colors.textMuted, fontSize: 13, marginTop: 4 },
  scoreFace: { width: 80, alignItems: 'center' },
  chartCard: {
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: radius.lg,
    marginTop: 14,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  muted: { color: colors.textMuted, fontWeight: '600' },
  daysRow: { flexDirection: 'row', justifyContent: 'space-between', width: W, marginTop: 4 },
  dayLabel: { color: colors.textMuted, fontSize: 12, width: W / 7, textAlign: 'center' },
  statRow: { gap: 12, marginTop: 14 },
  statCard: {
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  statHead: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  statLabel: { color: colors.textMuted, fontSize: 12 },
  statValue: { fontSize: 16, fontWeight: '700', marginTop: 2 },
  statDesc: { color: colors.textMuted, fontSize: 12, marginTop: 6 },
  topNutrient: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: radius.lg,
    marginTop: 14,
    gap: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  tnLabel: { color: colors.textMuted, fontSize: 12 },
  tnTitle: { color: colors.text, fontSize: 16, fontWeight: '700', marginTop: 2 },
  tnDesc: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
});

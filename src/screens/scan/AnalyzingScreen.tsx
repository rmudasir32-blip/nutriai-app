import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  FadeIn,
  useAnimatedProps,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { ReText } from '../../components/ReText';
import { colors, radius } from '../../theme';
import { RootStackParamList } from '../../navigation/types';
import { scanFoodImage } from '../../services/ai';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const SIZE = 180;
const STROKE = 12;
const R = (SIZE - STROKE) / 2;
const C = 2 * Math.PI * R;

const STEPS = [
  { label: 'Recognizing food' },
  { label: 'Calculating nutrition' },
  { label: 'Almost done…' },
];

export const AnalyzingScreen: React.FC = () => {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'Analyzing'>>();
  const imageUri = route.params?.imageUri ?? null;

  const progress = useSharedValue(0);

  useEffect(() => {
    let cancelled = false;
    progress.value = withTiming(0.85, {
      duration: 2000,
      easing: Easing.out(Easing.cubic),
    });

    const analyze = async () => {
      const [food] = await Promise.all([
        scanFoodImage(imageUri),
        new Promise((r) => setTimeout(r, 2000)),
      ]);
      progress.value = withTiming(1, { duration: 300 });
      setTimeout(() => {
        if (!cancelled) nav.replace('AddToMeal', { food });
      }, 350);
    };
    analyze();

    return () => {
      cancelled = true;
    };
  }, [nav, progress, imageUri]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: C * (1 - progress.value),
  }));

  const pctText = useDerivedValue(() => `${Math.round(progress.value * 100)}`);

  return (
    <Screen>
      <Header back title="Analyzing..." />
      <View style={styles.center}>
        <View style={{ width: SIZE, height: SIZE, alignItems: 'center', justifyContent: 'center' }}>
          <Svg width={SIZE} height={SIZE}>
            <Defs>
              <LinearGradient id="loadGrad" x1="0" y1="0" x2="1" y2="1">
                <Stop offset="0" stopColor={colors.green} />
                <Stop offset="1" stopColor={colors.greenStrong} />
              </LinearGradient>
            </Defs>
            <Circle
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={R}
              stroke={colors.border}
              strokeWidth={STROKE}
              fill="transparent"
            />
            <AnimatedCircle
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={R}
              stroke="url(#loadGrad)"
              strokeWidth={STROKE}
              fill="transparent"
              strokeDasharray={`${C} ${C}`}
              animatedProps={animatedProps}
              strokeLinecap="round"
              rotation={-90}
              origin={`${SIZE / 2}, ${SIZE / 2}`}
            />
          </Svg>
          <View style={styles.pctWrap} pointerEvents="none">
            <ReText style={styles.pct} text={pctText} />
            <Text style={styles.pctSign}>%</Text>
          </View>
        </View>

        <Text style={styles.detect}>Detecting ingredients</Text>

        <View style={styles.steps}>
          {STEPS.map((s, i) => (
            <Animated.View
              key={s.label}
              entering={FadeIn.delay(300 + i * 600).duration(300)}
              style={styles.step}
            >
              <Ionicons
                name={i === STEPS.length - 1 ? 'ellipsis-horizontal-circle' : 'checkmark-circle'}
                size={20}
                color={i === STEPS.length - 1 ? colors.textMuted : colors.green}
              />
              <Text style={styles.stepLabel}>{s.label}</Text>
            </Animated.View>
          ))}
        </View>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 28 },
  pctWrap: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  pct: { color: colors.text, fontSize: 44, fontWeight: '800', padding: 0, margin: 0, minWidth: 90, textAlign: 'right' },
  pctSign: { color: colors.text, fontSize: 22, fontWeight: '700', marginLeft: 2 },
  detect: { color: colors.textMuted, fontSize: 14 },
  steps: { gap: 12, alignSelf: 'stretch', paddingHorizontal: 32 },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.card,
    padding: 12,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  stepLabel: { color: colors.text, fontSize: 14 },
});

import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import Animated, {
  useAnimatedProps,
  useDerivedValue,
  useSharedValue,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { ReText } from './ReText';
import { colors } from '../theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface Props {
  consumed: number;
  goal: number;
  size?: number;
  stroke?: number;
  hideText?: boolean;
  smallText?: boolean;
}

export const CalorieRing: React.FC<Props> = ({
  consumed,
  goal,
  size = 180,
  stroke = 14,
  hideText = false,
  smallText = false,
}) => {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  const progress = useSharedValue(0);
  const target = Math.min(1, consumed / Math.max(goal, 1));
  const remaining = Math.max(0, Math.round(goal - consumed));

  useEffect(() => {
    progress.value = withTiming(target, { duration: 1100, easing: Easing.out(Easing.cubic) });
  }, [target, progress]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - progress.value),
  }));

  const consumedText = useDerivedValue(() =>
    `${Math.round(progress.value * Math.min(consumed, goal))}`,
  );

  return (
    <View style={[styles.wrap, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        <Defs>
          <LinearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={colors.green} stopOpacity="1" />
            <Stop offset="1" stopColor={colors.greenStrong} stopOpacity="1" />
          </LinearGradient>
        </Defs>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={colors.border}
          strokeWidth={stroke}
          fill="transparent"
          opacity={0.5}
        />
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#ringGrad)"
          strokeWidth={stroke}
          fill="transparent"
          strokeDasharray={`${circumference} ${circumference}`}
          animatedProps={animatedProps}
          strokeLinecap="round"
          rotation={-90}
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      {!hideText && (
        <View style={styles.center} pointerEvents="none">
          <ReText
            style={[styles.value, smallText && { fontSize: 28 }]}
            text={consumedText}
          />
          <Text style={[styles.unit, smallText && { fontSize: 11 }]}>
            / {Math.round(goal)} kcal
          </Text>
          {!smallText && (
            <Text style={styles.remaining}>{remaining > 0 ? `${remaining} kcal left` : 'Goal hit'}</Text>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center' },
  center: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    fontSize: 38,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: -1,
  },
  unit: { color: colors.textMuted, fontSize: 13, marginTop: 2 },
  remaining: { color: colors.textDim, fontSize: 11, marginTop: 4, letterSpacing: 0.4 },
});

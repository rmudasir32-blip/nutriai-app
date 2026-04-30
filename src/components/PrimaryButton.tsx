import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radius, shadows } from '../theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface Props {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'ghost' | 'outline' | 'gold';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
  full?: boolean;
}

export const PrimaryButton: React.FC<Props> = ({
  label,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  icon,
  style,
  textStyle,
  full = true,
}) => {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const onPressIn = () => {
    scale.value = withSpring(0.96, { damping: 15, stiffness: 250 });
  };
  const onPressOut = () => {
    scale.value = withSpring(1, { damping: 14, stiffness: 220 });
  };

  const handlePress = () => {
    if (disabled || loading) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    onPress?.();
  };

  const isPrimary = variant === 'primary';
  const isGold = variant === 'gold';
  const isOutline = variant === 'outline';
  const isGhost = variant === 'ghost';

  const Container: any = isPrimary || isGold ? LinearGradient : View;
  const containerProps: any =
    isPrimary
      ? { colors: [colors.green, colors.greenStrong], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } }
      : isGold
        ? {
            colors: [colors.premiumGold, colors.premiumGoldStrong],
            start: { x: 0, y: 0 },
            end: { x: 1, y: 1 },
          }
        : {};

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      disabled={disabled || loading}
      style={[
        styles.base,
        full && styles.full,
        animatedStyle,
        isPrimary && shadows.glow,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Container
        {...containerProps}
        style={[
          styles.inner,
          isOutline && styles.outline,
          isGhost && styles.ghost,
          (isOutline || isGhost) && styles.bgTransparent,
        ]}
      >
        {loading ? (
          <ActivityIndicator color={isPrimary || isGold ? '#0B0F0E' : colors.green} />
        ) : (
          <View style={styles.row}>
            {icon ? <View style={{ marginRight: 8 }}>{icon}</View> : null}
            <Text
              style={[
                styles.label,
                isOutline && { color: colors.text },
                isGhost && { color: colors.textMuted },
                textStyle,
              ]}
            >
              {label}
            </Text>
          </View>
        )}
      </Container>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  base: { borderRadius: radius.lg, overflow: 'hidden' },
  full: { alignSelf: 'stretch' },
  disabled: { opacity: 0.5 },
  inner: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 54,
  },
  outline: {
    borderWidth: 1,
    borderColor: colors.border,
  },
  ghost: {},
  bgTransparent: {
    backgroundColor: 'transparent',
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  label: {
    color: '#0B0F0E',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});

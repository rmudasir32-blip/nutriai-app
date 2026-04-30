import React from 'react';
import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { colors, radius, shadows } from '../theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface Props {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  selected?: boolean;
  elev?: boolean;
}

export const Card: React.FC<Props> = ({ children, style, onPress, selected, elev }) => {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  if (!onPress) {
    return (
      <View
        style={[
          styles.card,
          elev && shadows.card,
          selected && styles.selected,
          style,
        ]}
      >
        {children}
      </View>
    );
  }

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={() => (scale.value = withSpring(0.98, { damping: 14, stiffness: 220 }))}
      onPressOut={() => (scale.value = withSpring(1, { damping: 14, stiffness: 200 }))}
      style={[styles.card, elev && shadows.card, selected && styles.selected, animatedStyle, style]}
    >
      {children}
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  selected: {
    borderColor: colors.green,
    backgroundColor: colors.greenSoft,
  },
});

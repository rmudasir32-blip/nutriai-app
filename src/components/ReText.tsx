import React from 'react';
import { TextInput, TextInputProps } from 'react-native';
import Animated, {
  DerivedValue,
  SharedValue,
  useAnimatedProps,
} from 'react-native-reanimated';

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

interface Props extends Omit<TextInputProps, 'value'> {
  text: SharedValue<string> | DerivedValue<string>;
}

export const ReText: React.FC<Props> = ({ text, style, ...rest }) => {
  const animatedProps = useAnimatedProps(
    () =>
      ({
        text: text.value,
        defaultValue: text.value,
      }) as Partial<TextInputProps>,
  );
  return (
    <AnimatedTextInput
      underlineColorAndroid="transparent"
      editable={false}
      value={text.value}
      style={[{ padding: 0, margin: 0 }, style]}
      animatedProps={animatedProps}
      {...rest}
    />
  );
};

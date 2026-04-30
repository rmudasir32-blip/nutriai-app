import React from 'react';
import { StyleSheet, View, ViewStyle, ScrollView, ScrollViewProps } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { colors, layout } from '../theme';

interface Props {
  children: React.ReactNode;
  style?: ViewStyle;
  scroll?: boolean;
  noPadding?: boolean;
  scrollProps?: ScrollViewProps;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
}

export const Screen: React.FC<Props> = ({
  children,
  style,
  scroll = false,
  noPadding = false,
  scrollProps,
  edges = ['top', 'left', 'right'],
}) => {
  const insets = useSafeAreaInsets();
  const padding = noPadding ? {} : { paddingHorizontal: layout.screenPadding };

  return (
    <SafeAreaView edges={edges} style={[styles.safe]}>
      <StatusBar style="light" />
      {scroll ? (
        <ScrollView
          contentContainerStyle={[{ paddingBottom: 24 + insets.bottom }, padding, style]}
          showsVerticalScrollIndicator={false}
          {...scrollProps}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.container, padding, style]}>{children}</View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { flex: 1 },
});

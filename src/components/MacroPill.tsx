import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors, radius } from '../theme';

interface Props {
  label: string;
  value: string;
  color: string;
  style?: ViewStyle;
}

export const MacroPill: React.FC<Props> = ({ label, value, color, style }) => {
  return (
    <View style={[styles.wrap, style]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <View>
        <Text style={styles.value}>{value}</Text>
        <Text style={styles.label}>{label}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    gap: 10,
    flex: 1,
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
  value: { color: colors.text, fontSize: 16, fontWeight: '700' },
  label: { color: colors.textMuted, fontSize: 11, marginTop: 1 },
});

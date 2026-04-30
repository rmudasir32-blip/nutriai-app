import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors, typography } from '../theme';

interface Props {
  title?: string;
  back?: boolean;
  right?: React.ReactNode;
  onBack?: () => void;
  step?: { current: number; total: number };
}

export const Header: React.FC<Props> = ({ title, back, right, onBack, step }) => {
  const nav = useNavigation();
  return (
    <View style={styles.wrap}>
      <View style={styles.side}>
        {back ? (
          <Pressable
            onPress={onBack ?? (() => nav.canGoBack() && nav.goBack())}
            hitSlop={12}
            style={styles.backBtn}
          >
            <Ionicons name="chevron-back" size={22} color={colors.text} />
          </Pressable>
        ) : null}
      </View>
      <View style={styles.center}>
        {step ? (
          <Text style={styles.step}>{`Step ${step.current} of ${step.total}`}</Text>
        ) : (
          <Text style={styles.title} numberOfLines={1}>
            {title ?? ''}
          </Text>
        )}
      </View>
      <View style={[styles.side, { alignItems: 'flex-end' }]}>{right}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    minHeight: 44,
  },
  side: { width: 60 },
  center: { flex: 1, alignItems: 'center' },
  title: { ...typography.h3, fontWeight: '600' },
  step: { ...typography.bodyStrong, color: colors.textMuted, fontWeight: '600' },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
});

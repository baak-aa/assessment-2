import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { APP_COLORS } from '../constants/theme';

type ChipProps = {
  label: string;
  active: boolean;
  onPress: () => void;
};

export function Chip({ label, active, onPress }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.chip, active && styles.active, pressed && styles.pressed]}
    >
      <Text style={[styles.text, active && styles.activeText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
    backgroundColor: '#161616',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  active: {
    borderColor: APP_COLORS.accent,
    backgroundColor: '#2B1D4F',
  },
  pressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.9,
  },
  text: {
    color: APP_COLORS.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  activeText: {
    color: APP_COLORS.text,
  },
});

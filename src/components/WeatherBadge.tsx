import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { APP_COLORS } from '../constants/theme';

type WeatherBadgeProps = {
  label: string;
  mood: 'hot' | 'cold' | 'mild';
};

export function WeatherBadge({ label, mood }: WeatherBadgeProps) {
  const bg = mood === 'hot' ? '#3A1D1D' : mood === 'cold' ? '#172333' : '#232323';
  const color = mood === 'hot' ? '#FDB5B5' : mood === 'cold' ? '#A2D4FF' : APP_COLORS.text;

  return (
    <View style={[styles.badge, { backgroundColor: bg }]}> 
      <Text style={[styles.text, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#303030',
  },
  text: {
    fontSize: 12,
    fontWeight: '700',
  },
});

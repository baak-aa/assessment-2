import React from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { APP_COLORS, SLOT_ITEM_HEIGHT } from '../constants/theme';
import { ClothingItem } from '../types';

type SlotReelProps = {
  title: string;
  data: ClothingItem[];
  translateY: Animated.Value;
};

export function SlotReel({ title, data, translateY }: SlotReelProps) {
  return (
    <View style={styles.reelBlock}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.viewport}>
        <Animated.View style={{ transform: [{ translateY }] }}>
          {data.map((item, index) => (
            <View key={`${item.id}-${index}`} style={styles.row}>
              <Text numberOfLines={1} style={styles.name}>{item.name}</Text>
            </View>
          ))}
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  reelBlock: {
    flex: 1,
  },
  title: {
    color: APP_COLORS.textMuted,
    fontWeight: '700',
    fontSize: 12,
    marginBottom: 8,
    textAlign: 'center',
  },
  viewport: {
    height: SLOT_ITEM_HEIGHT,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#2D2D2D',
    backgroundColor: '#0E0E0E',
  },
  row: {
    height: SLOT_ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#2F2F2F',
  },
  name: {
    color: APP_COLORS.text,
    fontWeight: '700',
    fontSize: 13,
    maxWidth: '90%',
  },
});

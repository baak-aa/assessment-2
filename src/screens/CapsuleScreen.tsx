import React, { useEffect, useRef, useState } from 'react';
import { Animated, FlatList, StyleSheet, Text, View } from 'react-native';
import { APP_COLORS, CAPSULE_LIMIT } from '../constants/theme';
import { ClothingItem } from '../types';

type CapsuleScreenProps = {
  items: ClothingItem[];
  onToggleStatus: (id: string) => void;
  limitBreachTick: number;
  limitError: string;
};

export function CapsuleScreen({ items, onToggleStatus, limitBreachTick, limitError }: CapsuleScreenProps) {
  const activeItems = items.filter((item) => item.status === 'active');
  const tops = activeItems.filter((item) => item.category === 'top').length;
  const bottoms = activeItems.filter((item) => item.category === 'bottom').length;
  const shoes = activeItems.filter((item) => item.category === 'shoes').length;
  const combos = tops * bottoms * shoes;

  const shake = useRef(new Animated.Value(0)).current;
  const comboAnim = useRef(new Animated.Value(0)).current;
  const comboProgress = useRef(0);
  const [comboCount, setComboCount] = useState(0);

  useEffect(() => {
    const id = comboAnim.addListener(({ value }) => {
      setComboCount(Math.floor(value));
    });

    return () => {
      comboAnim.removeListener(id);
    };
  }, [comboAnim]);

  useEffect(() => {
    comboAnim.stopAnimation(() => {
      comboAnim.setValue(comboProgress.current);
      Animated.timing(comboAnim, {
        toValue: combos,
        duration: 700,
        useNativeDriver: false,
      }).start(() => {
        comboProgress.current = combos;
      });
    });
  }, [combos, comboAnim]);

  useEffect(() => {
    Animated.sequence([
      Animated.timing(shake, { toValue: 1, duration: 50, useNativeDriver: true }),
      Animated.timing(shake, { toValue: -1, duration: 50, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 0.8, duration: 50, useNativeDriver: true }),
      Animated.timing(shake, { toValue: -0.8, duration: 50, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  }, [limitBreachTick, shake]);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.counterCard,
          {
            transform: [
              {
                translateX: shake.interpolate({
                  inputRange: [-1, 1],
                  outputRange: [-9, 9],
                }),
              },
            ],
          },
        ]}
      >
        <Text style={styles.caption}>Capsule Active Items</Text>
        <Text style={styles.activeCount}>{activeItems.length}/{CAPSULE_LIMIT}</Text>
        {!!limitError && <Text style={styles.error}>{limitError}</Text>}
      </Animated.View>

      <View style={styles.card}>
        <Text style={styles.caption}>Combination Count</Text>
        <Text style={styles.formula}>{tops} x {bottoms} x {shoes}</Text>
        <Text style={styles.comboResult}>{comboCount.toLocaleString()}</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const active = item.status === 'active';
          return (
            <View style={styles.row}>
              <View style={styles.left}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.meta}>{item.category} | {item.weight}</Text>
              </View>
              <Text
                onPress={() => onToggleStatus(item.id)}
                style={[styles.status, active ? styles.statusActive : styles.statusArchived]}
              >
                {active ? 'Active' : 'Archived'}
              </Text>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: APP_COLORS.bg,
    padding: 14,
    gap: 12,
  },
  counterCard: {
    backgroundColor: APP_COLORS.card,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
  },
  card: {
    backgroundColor: APP_COLORS.card,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
  },
  caption: {
    color: APP_COLORS.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  activeCount: {
    color: APP_COLORS.text,
    fontSize: 34,
    fontWeight: '800',
    marginTop: 4,
  },
  error: {
    color: APP_COLORS.danger,
    marginTop: 5,
    fontWeight: '700',
  },
  formula: {
    color: '#BCBCBC',
    marginTop: 4,
    fontWeight: '600',
  },
  comboResult: {
    color: APP_COLORS.accentSoft,
    marginTop: 8,
    fontSize: 31,
    fontWeight: '800',
  },
  list: {
    gap: 8,
    paddingBottom: 20,
  },
  row: {
    backgroundColor: '#121212',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  left: {
    flex: 1,
  },
  name: {
    color: APP_COLORS.text,
    fontWeight: '700',
  },
  meta: {
    color: APP_COLORS.textMuted,
    marginTop: 2,
    fontSize: 12,
  },
  status: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 10,
    overflow: 'hidden',
    fontWeight: '700',
    fontSize: 12,
  },
  statusActive: {
    color: '#F2EDFF',
    backgroundColor: '#37205E',
  },
  statusArchived: {
    color: APP_COLORS.textMuted,
    backgroundColor: '#222',
  },
});

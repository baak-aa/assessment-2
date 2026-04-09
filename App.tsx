import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { APP_COLORS, CAPSULE_LIMIT } from './src/constants/theme';
import { CapsuleScreen } from './src/screens/CapsuleScreen';
import { ChaosScreen } from './src/screens/ChaosScreen';
import { WardrobeScreen } from './src/screens/WardrobeScreen';
import { ClothingItem, ItemStatus, ScreenName } from './src/types';
import { storage } from './src/utils/storage';

type CreateInput = {
  name: string;
  category: ClothingItem['category'];
  imageUri: string;
  colorName?: string;
  colorHex?: string;
  weight: ClothingItem['weight'];
};

export default function App() {
  const [screen, setScreen] = useState<ScreenName>('wardrobe');
  const [items, setItems] = useState<ClothingItem[]>([]);
  const [temperature, setTemperature] = useState(32);
  const [limitError, setLimitError] = useState('');
  const [limitBreachTick, setLimitBreachTick] = useState(0);

  useEffect(() => {
    const hydrate = async () => {
      const raw = await AsyncStorage.getItem(storage.key);
      setItems(storage.parse(raw));
    };

    hydrate();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(storage.key, storage.serialize(items)).catch(() => {});
  }, [items]);

  const sortedItems = useMemo(
    () => [...items].sort((a, b) => b.createdAt - a.createdAt),
    [items],
  );

  const showLimitError = () => {
    setLimitError(`Capsule Mode supports max ${CAPSULE_LIMIT} active items.`);
    setLimitBreachTick((prev) => prev + 1);
    setTimeout(() => setLimitError(''), 1500);
  };

  const createItem = (input: CreateInput) => {
    setItems((prev) => [
      {
        id: `${Date.now()}-${Math.random().toString(16).slice(2, 7)}`,
        name: input.name,
        category: input.category,
        imageUri: input.imageUri,
        colorName: input.colorName,
        colorHex: input.colorHex,
        weight: input.weight,
        status: 'archived',
        createdAt: Date.now(),
      },
      ...prev,
    ]);
  };

  const toggleItemStatus = (id: string) => {
    setItems((prev) => {
      const target = prev.find((item) => item.id === id);
      if (!target) {
        return prev;
      }

      const nextStatus: ItemStatus = target.status === 'active' ? 'archived' : 'active';
      const activeInPrev = prev.filter((item) => item.status === 'active').length;
      if (nextStatus === 'active' && activeInPrev >= CAPSULE_LIMIT) {
        showLimitError();
        return prev;
      }

      return prev.map((item) => {
        if (item.id !== id) {
          return item;
        }
        return { ...item, status: nextStatus };
      });
    });
  };

  const deleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.brand}>Closet.AI</Text>
        <Text style={styles.sub}>Offline wardrobe with Capsule and Chaos modes</Text>
      </View>

      <View style={styles.tabs}>
        {(['wardrobe', 'capsule', 'chaos'] as ScreenName[]).map((name) => (
          <Pressable
            key={name}
            onPress={() => setScreen(name)}
            style={({ pressed }) => [
              styles.tab,
              screen === name && styles.tabActive,
              pressed && styles.tabPressed,
            ]}
          >
            <Text style={[styles.tabText, screen === name && styles.tabTextActive]}>{name}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.content}>
        {screen === 'wardrobe' && (
          <WardrobeScreen
            items={sortedItems}
            onCreateItem={createItem}
            onToggleStatus={toggleItemStatus}
            onDeleteItem={deleteItem}
          />
        )}

        {screen === 'capsule' && (
          <CapsuleScreen
            items={sortedItems}
            onToggleStatus={toggleItemStatus}
            limitBreachTick={limitBreachTick}
            limitError={limitError}
          />
        )}

        {screen === 'chaos' && (
          <ChaosScreen
            items={sortedItems}
            temperature={temperature}
            setTemperature={setTemperature}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: APP_COLORS.bg,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 10,
    backgroundColor: APP_COLORS.bg,
  },
  brand: {
    color: APP_COLORS.text,
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  sub: {
    color: APP_COLORS.textMuted,
    marginTop: 2,
    fontSize: 12,
  },
  tabs: {
    flexDirection: 'row',
    marginHorizontal: 14,
    borderRadius: 16,
    backgroundColor: '#121212',
    borderWidth: 1,
    borderColor: APP_COLORS.border,
    padding: 6,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    paddingVertical: 10,
  },
  tabActive: {
    backgroundColor: APP_COLORS.accent,
  },
  tabPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  tabText: {
    color: APP_COLORS.textMuted,
    fontWeight: '700',
    textTransform: 'capitalize',
    fontSize: 13,
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
});

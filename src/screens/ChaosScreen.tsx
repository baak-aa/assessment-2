import * as Haptics from 'expo-haptics';
import React, { useMemo, useRef, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import { SlotReel } from '../components/SlotReel';
import { WeatherBadge } from '../components/WeatherBadge';
import { APP_COLORS, SLOT_ITEM_HEIGHT } from '../constants/theme';
import { ClothingItem, Outfit } from '../types';
import { getOutfitColorScore } from '../utils/color';
import { applyWeatherLogic, getWeatherBadge, getWeatherMood } from '../utils/weather';

type ChaosScreenProps = {
  items: ClothingItem[];
  temperature: number;
  setTemperature: (temp: number) => void;
};

const randomPick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

const buildReelData = (pool: ClothingItem[], finalItem: ClothingItem) => {
  const reels: ClothingItem[] = [];
  for (let index = 0; index < 20; index += 1) {
    reels.push(randomPick(pool));
  }
  reels.push(finalItem);
  return reels;
};

export function ChaosScreen({ items, temperature, setTemperature }: ChaosScreenProps) {
  const [spinning, setSpinning] = useState(false);
  const [outfit, setOutfit] = useState<Outfit | null>(null);
  const [generationError, setGenerationError] = useState('');

  const [topData, setTopData] = useState<ClothingItem[]>([]);
  const [bottomData, setBottomData] = useState<ClothingItem[]>([]);
  const [shoeData, setShoeData] = useState<ClothingItem[]>([]);

  const topY = useRef(new Animated.Value(0)).current;
  const bottomY = useRef(new Animated.Value(0)).current;
  const shoeY = useRef(new Animated.Value(0)).current;

  const mood = getWeatherMood(temperature);
  const weatherLabel = getWeatherBadge(temperature);

  const activeItems = items.filter((item) => item.status === 'active');
  const sourceItems = activeItems.length ? activeItems : items;
  const weatherAwareItems = useMemo(
    () => applyWeatherLogic(sourceItems, temperature),
    [sourceItems, temperature],
  );

  const colorScore = outfit ? getOutfitColorScore(outfit) : null;

  const spinReel = (
    value: Animated.Value,
    length: number,
    totalDuration: number,
    done?: () => void,
  ) => {
    const finalOffset = -SLOT_ITEM_HEIGHT * (length - 1);
    const nearOffset = finalOffset + SLOT_ITEM_HEIGHT * 1.2;

    value.setValue(0);

    Animated.sequence([
      Animated.timing(value, {
        toValue: nearOffset,
        duration: Math.round(totalDuration * 0.72),
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(value, {
        toValue: finalOffset,
        duration: Math.round(totalDuration * 0.24),
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }),
      Animated.spring(value, {
        toValue: finalOffset,
        speed: 20,
        bounciness: 5,
        useNativeDriver: true,
      }),
    ]).start(done);
  };

  const generateOutfit = () => {
    const tops = weatherAwareItems.filter((item) => item.category === 'top');
    const bottoms = weatherAwareItems.filter((item) => item.category === 'bottom');
    const shoes = weatherAwareItems.filter((item) => item.category === 'shoes');

    if (!tops.length || !bottoms.length || !shoes.length) {
      setOutfit(null);
      setGenerationError('Need at least one top, bottom, and shoes for current weather logic.');
      return;
    }
    setGenerationError('');

    const topFinal = randomPick(tops);
    const bottomFinal = randomPick(bottoms);
    const shoeFinal = randomPick(shoes);

    const topReel = buildReelData(tops, topFinal);
    const bottomReel = buildReelData(bottoms, bottomFinal);
    const shoeReel = buildReelData(shoes, shoeFinal);

    setTopData(topReel);
    setBottomData(bottomReel);
    setShoeData(shoeReel);
    setOutfit(null);
    setSpinning(true);

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});

    spinReel(topY, topReel.length, 1300);
    spinReel(bottomY, bottomReel.length, 1650);
    spinReel(shoeY, shoeReel.length, 1950, () => {
      setOutfit({ top: topFinal, bottom: bottomFinal, shoes: shoeFinal });
      setSpinning(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Chaos Mode</Text>
        <WeatherBadge label={weatherLabel} mood={mood} />

        <View style={styles.tempRow}>
          <Pressable style={styles.tempBtn} onPress={() => setTemperature(34)}>
            <Text style={styles.tempText}>Hot ☀️</Text>
          </Pressable>
          <Pressable style={styles.tempBtn} onPress={() => setTemperature(16)}>
            <Text style={styles.tempText}>Cold ❄️</Text>
          </Pressable>
        </View>

        <Pressable disabled={spinning} onPress={generateOutfit} style={[styles.generateBtn, spinning && styles.disabled]}>
          <Text style={styles.generateText}>{spinning ? 'Spinning...' : 'Generate Outfit'}</Text>
        </Pressable>
        {!!generationError && <Text style={styles.error}>{generationError}</Text>}
      </View>

      <View style={styles.slotCard}>
        <SlotReel title="Top" data={topData} translateY={topY} />
        <SlotReel title="Bottom" data={bottomData} translateY={bottomY} />
        <SlotReel title="Shoes" data={shoeData} translateY={shoeY} />
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Result</Text>
        {!outfit ? (
          <Text style={styles.placeholder}>Spin to lock your next look.</Text>
        ) : (
          <View style={styles.resultWrap}>
            <Text style={styles.item}>Top: {outfit.top.name}</Text>
            <Text style={styles.item}>Bottom: {outfit.bottom.name}</Text>
            <Text style={styles.item}>Shoes: {outfit.shoes.name}</Text>

            {!!colorScore && (
              <View style={[styles.clashBadge, { backgroundColor: colorScore.isClash ? '#3A1D1D' : '#173422' }]}>
                <Text style={[styles.clashText, { color: colorScore.isClash ? '#FFB4B4' : '#A7F3B8' }]}>
                  {colorScore.label}
                </Text>
              </View>
            )}
          </View>
        )}
      </View>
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
  card: {
    backgroundColor: APP_COLORS.card,
    borderRadius: 16,
    padding: 13,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
    shadowColor: '#000',
    shadowOpacity: 0.36,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 5,
  },
  title: {
    color: APP_COLORS.text,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 8,
  },
  tempRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 11,
    marginBottom: 10,
  },
  tempBtn: {
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#1C1C1C',
    borderWidth: 1,
    borderColor: APP_COLORS.border,
  },
  tempText: {
    color: APP_COLORS.text,
    fontWeight: '700',
  },
  generateBtn: {
    backgroundColor: APP_COLORS.accent,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  disabled: {
    opacity: 0.7,
  },
  generateText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
  },
  error: {
    color: '#FCA5A5',
    marginTop: 8,
    fontWeight: '700',
    fontSize: 12,
  },
  slotCard: {
    backgroundColor: '#101010',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
    padding: 12,
    gap: 8,
    flexDirection: 'row',
  },
  placeholder: {
    color: APP_COLORS.textMuted,
  },
  resultWrap: {
    gap: 6,
  },
  item: {
    color: APP_COLORS.text,
    fontWeight: '700',
  },
  clashBadge: {
    marginTop: 8,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#313131',
  },
  clashText: {
    fontWeight: '800',
    fontSize: 12,
  },
});

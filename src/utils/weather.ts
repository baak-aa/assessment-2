import { ClothingItem } from '../types';

export type WeatherMood = 'hot' | 'cold' | 'mild';

export const getWeatherMood = (tempC: number): WeatherMood => {
  if (tempC > 30) {
    return 'hot';
  }
  if (tempC < 20) {
    return 'cold';
  }
  return 'mild';
};

export const getWeatherBadge = (tempC: number) => {
  const mood = getWeatherMood(tempC);
  if (mood === 'hot') {
    return `Hot ☀️ ${tempC}C`;
  }
  if (mood === 'cold') {
    return `Cold ❄️ ${tempC}C`;
  }
  return `Mild ${tempC}C`;
};

export const applyWeatherLogic = (items: ClothingItem[], tempC: number) => {
  const mood = getWeatherMood(tempC);

  if (mood === 'hot') {
    return items.filter((item) => item.weight !== 'heavy');
  }

  if (mood === 'cold') {
    const tops = items.filter((item) => item.category === 'top');
    const heavyTops = tops.filter((item) => item.weight === 'heavy');

    if (heavyTops.length === 0) {
      return items;
    }

    return [
      ...heavyTops,
      ...items.filter((item) => item.category !== 'top'),
      ...tops.filter((item) => item.weight !== 'heavy'),
    ];
  }

  return items;
};

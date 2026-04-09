import { Outfit } from '../types';

type RGB = { r: number; g: number; b: number };

const DEFAULT_HEX = '#808080';

const toRgb = (hex: string): RGB => {
  const normalized = (hex || DEFAULT_HEX).replace('#', '');
  const safe = normalized.length === 3
    ? normalized.split('').map((v) => `${v}${v}`).join('')
    : normalized;

  const value = Number.parseInt(safe, 16);
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255,
  };
};

export const rgbDistance = (hexA: string, hexB: string) => {
  const a = toRgb(hexA);
  const b = toRgb(hexB);
  return Math.sqrt((a.r - b.r) ** 2 + (a.g - b.g) ** 2 + (a.b - b.b) ** 2);
};

export const getOutfitColorScore = (outfit: Outfit) => {
  const colors = [
    outfit.top.colorHex || DEFAULT_HEX,
    outfit.bottom.colorHex || DEFAULT_HEX,
    outfit.shoes.colorHex || DEFAULT_HEX,
  ];

  const distances = [
    rgbDistance(colors[0], colors[1]),
    rgbDistance(colors[0], colors[2]),
    rgbDistance(colors[1], colors[2]),
  ];

  const averageDistance = distances.reduce((sum, d) => sum + d, 0) / distances.length;
  const isClash = averageDistance > 190;

  return {
    averageDistance,
    isClash,
    label: isClash ? 'Clash' : 'Good combination',
  };
};

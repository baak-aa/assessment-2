import { Category, LayerWeight } from '../types';

export const APP_COLORS = {
  bg: '#0A0A0A',
  card: '#111111',
  cardAlt: '#151515',
  accent: '#8B5CF6',
  accentSoft: '#A78BFA',
  text: '#F5F5F7',
  textMuted: '#A1A1AA',
  success: '#22C55E',
  danger: '#EF4444',
  border: '#242424',
};

export const CAPSULE_LIMIT = 33;
export const SLOT_ITEM_HEIGHT = 66;

export const CATEGORY_OPTIONS: Category[] = ['top', 'bottom', 'shoes'];
export const WEIGHT_OPTIONS: LayerWeight[] = ['light', 'heavy'];

export const COLOR_OPTIONS = [
  { name: 'None', hex: '' },
  { name: 'Black', hex: '#111111' },
  { name: 'White', hex: '#F5F5F5' },
  { name: 'Grey', hex: '#808089' },
  { name: 'Navy', hex: '#1E2A62' },
  { name: 'Blue', hex: '#3B82F6' },
  { name: 'Green', hex: '#16A34A' },
  { name: 'Red', hex: '#DC2626' },
  { name: 'Yellow', hex: '#EAB308' },
  { name: 'Brown', hex: '#7C4A2E' },
  { name: 'Beige', hex: '#D4BFA3' },
  { name: 'Purple', hex: '#7C3AED' },
];

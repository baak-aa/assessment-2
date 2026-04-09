import { ClothingItem } from '../types';

const STORAGE_KEY = 'closet_ai_v2';

export const storage = {
  key: STORAGE_KEY,
  serialize(items: ClothingItem[]) {
    return JSON.stringify(items);
  },
  parse(raw: string | null) {
    if (!raw) {
      return [] as ClothingItem[];
    }

    try {
      const parsed = JSON.parse(raw) as ClothingItem[];
      return parsed;
    } catch {
      return [] as ClothingItem[];
    }
  },
};

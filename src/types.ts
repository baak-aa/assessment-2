export type Category = 'top' | 'bottom' | 'shoes';
export type ItemStatus = 'active' | 'archived';
export type LayerWeight = 'light' | 'heavy';
export type ScreenName = 'wardrobe' | 'capsule' | 'chaos';

export type ClothingItem = {
  id: string;
  name: string;
  category: Category;
  imageUri: string;
  colorName?: string;
  colorHex?: string;
  status: ItemStatus;
  weight: LayerWeight;
  createdAt: number;
};

export type Outfit = {
  top: ClothingItem;
  bottom: ClothingItem;
  shoes: ClothingItem;
};

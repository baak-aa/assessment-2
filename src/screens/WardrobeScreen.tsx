import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import { Alert, FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Chip } from '../components/Chip';
import { ItemGridCard } from '../components/ItemGridCard';
import { APP_COLORS, CATEGORY_OPTIONS, COLOR_OPTIONS, WEIGHT_OPTIONS } from '../constants/theme';
import { Category, ClothingItem, LayerWeight } from '../types';

type NewItemInput = {
  name: string;
  category: Category;
  imageUri: string;
  colorName?: string;
  colorHex?: string;
  weight: LayerWeight;
};

type WardrobeScreenProps = {
  items: ClothingItem[];
  onCreateItem: (input: NewItemInput) => void;
  onToggleStatus: (id: string) => void;
  onDeleteItem: (id: string) => void;
};

export function WardrobeScreen({ items, onCreateItem, onToggleStatus, onDeleteItem }: WardrobeScreenProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Category>('top');
  const [weight, setWeight] = useState<LayerWeight>('light');
  const [color, setColor] = useState(COLOR_OPTIONS[0]);
  const [imageUri, setImageUri] = useState('');

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission needed', 'Allow photo access for wardrobe images.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.75,
      aspect: [4, 5],
    });

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }
  };

  const createItem = () => {
    if (!name.trim() || !imageUri) {
      Alert.alert('Missing fields', 'Add a name and photo.');
      return;
    }

    onCreateItem({
      name: name.trim(),
      category,
      imageUri,
      colorHex: color.hex || undefined,
      colorName: color.hex ? color.name : undefined,
      weight,
    });

    setName('');
    setCategory('top');
    setWeight('light');
    setColor(COLOR_OPTIONS[0]);
    setImageUri('');
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  };

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      numColumns={2}
      columnWrapperStyle={styles.gridRow}
      contentContainerStyle={styles.container}
      ListHeaderComponent={
        <View style={styles.card}>
          <Text style={styles.title}>Add to Closet</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Item name"
            placeholderTextColor="#767676"
            style={styles.input}
          />

          <Text style={styles.label}>Category</Text>
          <View style={styles.rowWrap}>
            {CATEGORY_OPTIONS.map((option) => (
              <Chip
                key={option}
                label={option}
                active={category === option}
                onPress={() => setCategory(option)}
              />
            ))}
          </View>

          <Text style={styles.label}>Weight</Text>
          <View style={styles.rowWrap}>
            {WEIGHT_OPTIONS.map((option) => (
              <Chip
                key={option}
                label={option}
                active={weight === option}
                onPress={() => setWeight(option)}
              />
            ))}
          </View>

          <Text style={styles.label}>Color (optional)</Text>
          <View style={styles.rowWrap}>
            {COLOR_OPTIONS.map((option) => (
              <Pressable
                key={option.name}
                onPress={() => setColor(option)}
                style={[
                  styles.colorDot,
                  { backgroundColor: option.hex || '#2E2E2E' },
                  color.name === option.name && styles.colorDotActive,
                ]}
              />
            ))}
          </View>

          <View style={styles.actionRow}>
            <Pressable style={styles.secondaryBtn} onPress={pickImage}>
              <Text style={styles.secondaryText}>{imageUri ? 'Change Image' : 'Pick Image'}</Text>
            </Pressable>
            <Pressable style={styles.primaryBtn} onPress={createItem}>
              <Text style={styles.primaryText}>Add Item</Text>
            </Pressable>
          </View>

          {!!imageUri && <Image source={{ uri: imageUri }} style={styles.preview} />}
        </View>
      }
      ListEmptyComponent={<Text style={styles.empty}>You have outfits but nothing to wear 😏</Text>}
      renderItem={({ item }) => (
        <View style={styles.cell}>
          <ItemGridCard
            item={item}
            onToggleStatus={() => onToggleStatus(item.id)}
            onDelete={() => onDeleteItem(item.id)}
          />
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 14,
    gap: 10,
    backgroundColor: APP_COLORS.bg,
  },
  card: {
    backgroundColor: APP_COLORS.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },
  title: {
    color: APP_COLORS.text,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#161616',
    borderWidth: 1,
    borderColor: APP_COLORS.border,
    borderRadius: 12,
    color: APP_COLORS.text,
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  label: {
    marginTop: 10,
    marginBottom: 7,
    color: APP_COLORS.textMuted,
    fontWeight: '600',
  },
  rowWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  colorDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#444',
  },
  colorDotActive: {
    borderColor: APP_COLORS.accentSoft,
    borderWidth: 3,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  secondaryBtn: {
    flex: 1,
    borderRadius: 12,
    backgroundColor: '#1C1C1C',
    borderWidth: 1,
    borderColor: APP_COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
  },
  secondaryText: {
    color: APP_COLORS.text,
    fontWeight: '700',
    fontSize: 12,
  },
  primaryBtn: {
    flex: 1,
    borderRadius: 12,
    backgroundColor: APP_COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
  },
  primaryText: {
    color: '#FFF',
    fontWeight: '800',
  },
  preview: {
    width: '100%',
    height: 165,
    borderRadius: 12,
    marginTop: 10,
  },
  gridRow: {
    gap: 10,
  },
  cell: {
    flex: 1,
  },
  empty: {
    color: APP_COLORS.textMuted,
    textAlign: 'center',
    marginTop: 20,
  },
});

import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { APP_COLORS } from '../constants/theme';
import { ClothingItem } from '../types';

type ItemGridCardProps = {
  item: ClothingItem;
  onToggleStatus: () => void;
  onDelete: () => void;
};

export function ItemGridCard({ item, onToggleStatus, onDelete }: ItemGridCardProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.imageUri }} style={styles.image} />
      <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
      <Text style={styles.meta}>{item.category} | {item.weight}</Text>

      <View style={styles.bottomRow}>
        <Pressable style={[styles.statusBtn, item.status === 'active' && styles.statusBtnActive]} onPress={onToggleStatus}>
          <Text style={styles.statusText}>{item.status === 'active' ? 'Active' : 'Archived'}</Text>
        </Pressable>
        <Pressable style={styles.deleteBtn} onPress={onDelete}>
          <Text style={styles.deleteText}>X</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: APP_COLORS.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
    padding: 10,
    flex: 1,
  },
  image: {
    width: '100%',
    height: 130,
    borderRadius: 12,
  },
  name: {
    color: APP_COLORS.text,
    fontWeight: '700',
    marginTop: 8,
    fontSize: 14,
  },
  meta: {
    color: APP_COLORS.textMuted,
    marginTop: 2,
    fontSize: 12,
  },
  bottomRow: {
    flexDirection: 'row',
    marginTop: 9,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusBtn: {
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
    backgroundColor: '#1B1B1B',
    borderWidth: 1,
    borderColor: APP_COLORS.border,
  },
  statusBtnActive: {
    borderColor: APP_COLORS.accent,
    backgroundColor: '#2A1F43',
  },
  statusText: {
    color: APP_COLORS.text,
    fontSize: 12,
    fontWeight: '700',
  },
  deleteBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#32151A',
  },
  deleteText: {
    color: '#FE7373',
    fontWeight: '700',
  },
});

// SeriesHub Genre Chip Component
import React from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';

interface GenreChipProps {
  genre: string;
  isSelected: boolean;
  onPress: () => void;
}

export const GenreChip: React.FC<GenreChipProps> = ({ genre, isSelected, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.chip, isSelected && styles.selectedChip]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.text, isSelected && styles.selectedText]}>{genre}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#2a2a4a',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#3a3a5a',
  },
  selectedChip: {
    backgroundColor: '#8b5cf6',
    borderColor: '#8b5cf6',
  },
  text: {
    color: '#888',
    fontSize: 14,
    fontWeight: '500',
  },
  selectedText: {
    color: '#fff',
  },
});

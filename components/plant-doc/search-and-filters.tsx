import { View, Text, TextInput, StyleSheet, ScrollView, Pressable } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useState } from 'react';

const FILTERS = ['พืชไร่', 'พืชสวน', 'ไม้ยืนต้น', 'ไม้ดอก'];

export function SearchAndFilters() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const [selected, setSelected] = useState('พืชไร่');

  return (
    <View style={styles.wrap}>
      <View style={[styles.searchRow, { backgroundColor: colors.card }]}>
        <MaterialIcons name="search" size={22} color={colors.icon} />
        <TextInput
          placeholder="ค้นหาพืช, โรค, หรืออาการ..."
          placeholderTextColor={colors.icon}
          style={[styles.input, { color: colors.text }]}
        />
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}
      >
        {FILTERS.map((label) => (
          <Pressable
            key={label}
            onPress={() => setSelected(label)}
            style={[
              styles.chip,
              { borderColor: colors.cardBorder },
              selected === label && { backgroundColor: colors.tint + '22', borderColor: colors.tint },
            ]}
          >
            <Text
              style={[
                styles.chipText,
                { color: colors.text },
                selected === label && { color: colors.tint, fontWeight: '600' },
              ]}
            >
              {label}
            </Text>
          </Pressable>
        ))}
        <Pressable style={[styles.chip, styles.addChip, { borderColor: colors.tint }]}>
          <Text style={[styles.addChipText, { color: colors.tint }]}>+ เพิ่ม</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: 16, paddingVertical: 12, gap: 12 },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 4,
  },
  chips: { flexDirection: 'row', gap: 8, paddingRight: 16 },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipText: { fontSize: 14 },
  addChip: { borderStyle: 'dashed' },
  addChipText: { fontSize: 14, fontWeight: '600' },
});

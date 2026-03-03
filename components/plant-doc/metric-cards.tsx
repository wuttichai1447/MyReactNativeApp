import { View, Text, StyleSheet } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const ITEMS = [
  { label: 'อุณหภูมิเฉลี่ย', value: '32°C', icon: 'thermostat' as const },
  { label: 'ความชื้นในดิน', value: '65%', icon: 'water' as const },
  { label: 'แสงแดด', value: 'High', icon: 'wb-sunny' as const },
  { label: 'ความเสี่ยงโรค', value: 'ต่ำ', icon: 'warning' as const },
];

export function MetricCards() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];

  return (
    <View style={styles.row}>
      {ITEMS.map((item) => (
        <View
          key={item.label}
          style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
        >
          <MaterialIcons name={item.icon} size={22} color={colors.tint} />
          <Text style={[styles.value, { color: colors.text }]}>{item.value}</Text>
          <Text style={[styles.label, { color: colors.icon }]}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 20,
  },
  card: {
    flex: 1,
    minWidth: '45%',
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 4,
  },
  value: { fontSize: 18, fontWeight: '700' },
  label: { fontSize: 12 },
});

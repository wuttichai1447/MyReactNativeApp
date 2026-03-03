import { View, Text, StyleSheet, Pressable, useWindowDimensions } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type DashboardHeaderProps = {
  title?: string;
  subtitle?: string;
};

export function DashboardHeader({
  title = 'ภาพรวมฟาร์ม',
  subtitle = 'ข้อมูลสภาพอากาศและสุขภาพพืชวันนี้',
}: DashboardHeaderProps = {}) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const showRightIcons = width >= 768;

  return (
    <View style={[styles.row, { borderBottomColor: colors.cardBorder }]}>
      <Pressable
        onPress={() => (navigation as any).openDrawer?.()}
        style={styles.menuBtn}
        hitSlop={12}
      >
        <MaterialIcons name="menu" size={24} color={colors.text} />
      </Pressable>
      <View style={styles.titleBlock}>
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
        <Text style={[styles.subtitle, { color: colors.icon }]}>{subtitle}</Text>
      </View>
      {showRightIcons && (
        <View style={styles.rightIcons}>
          <Pressable style={styles.iconBtn}>
            <MaterialIcons name="notifications-none" size={24} color={colors.icon} />
          </Pressable>
          <Pressable style={styles.iconBtn}>
            <MaterialIcons name="fullscreen" size={24} color={colors.icon} />
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    gap: 16,
  },
  menuBtn: {
    padding: 4,
  },
  titleBlock: { flex: 1 },
  title: { fontSize: 20, fontWeight: '700' },
  subtitle: { fontSize: 13, marginTop: 2 },
  rightIcons: { flexDirection: 'row', gap: 8 },
  iconBtn: { padding: 8 },
});

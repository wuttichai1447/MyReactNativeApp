import { DrawerContentScrollView, DrawerContentComponentProps } from '@react-navigation/drawer';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const menuItems = [
  { href: '/', label: 'แดชบอร์ด', icon: 'home' as const },
  { href: '/disease-check', label: 'ตรวจโรคพืช', icon: 'camera-alt' as const },
  { href: '/my-plants', label: 'พืชของฉัน', icon: 'eco' as const },
  { href: '/reports', label: 'รายงานผล', icon: 'assessment' as const },
  { href: '/experts', label: 'ปรึกษาผู้เชี่ยวชาญ', icon: 'person' as const },
  { href: '/settings', label: 'ตั้งค่า', icon: 'settings' as const },
];

export function PlantDocDrawerContent(props: DrawerContentComponentProps) {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const pathname = usePathname();
  const colors = Colors[colorScheme ?? 'dark'];
  const isActive = (href: string) => {
    if (href === '/') return pathname === '/' || pathname === '';
    return pathname.startsWith(href);
  };

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.container}>
      <View style={styles.logoRow}>
        <MaterialIcons name="eco" size={28} color={colors.tint} />
        <Text style={[styles.logoText, { color: colors.text }]}>PlantDoc</Text>
      </View>
      <View style={styles.menu}>
        {menuItems.map((item) => {
          const active = isActive(item.href);
          return (
            <Pressable
              key={item.href}
              onPress={() => router.push(item.href as any)}
              style={[styles.menuItem, active && { backgroundColor: colors.tint + '22' }]}
            >
              <MaterialIcons
                name={item.icon}
                size={24}
                color={active ? colors.tint : colors.icon}
              />
              <Text style={[styles.menuLabel, { color: active ? colors.tint : colors.text }]}>
                {item.label}
              </Text>
              <MaterialIcons name="chevron-right" size={20} color={colors.icon} />
            </Pressable>
          );
        })}
      </View>
      <View style={styles.userSection}>
        <View style={styles.avatar} />
        <View style={styles.userText}>
          <Text style={[styles.userName, { color: colors.text }]}>สมชาย ใจดี</Text>
          <Text style={[styles.userRole, { color: colors.icon }]}>เกษตรกรมือโปร</Text>
        </View>
        <MaterialIcons name="chevron-right" size={20} color={colors.icon} />
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 48,
    paddingHorizontal: 12,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 32,
    paddingLeft: 8,
  },
  logoText: {
    fontSize: 20,
    fontWeight: '700',
  },
  menu: {
    flex: 1,
    gap: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
  },
  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#3f3f46',
  },
  userText: { flex: 1 },
  userName: { fontSize: 15, fontWeight: '600' },
  userRole: { fontSize: 12, marginTop: 2 },
});

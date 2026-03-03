import { Drawer } from 'expo-router/drawer';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { PlantDocDrawerContent } from '@/components/plant-doc/drawer-content';

export default function DrawerLayout() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];

  return (
    <Drawer
      drawerContent={(props) => <PlantDocDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: { backgroundColor: colors.background, width: 280 },
      }}
    >
      <Drawer.Screen name="index" options={{ drawerLabel: 'แดชบอร์ด' }} />
      <Drawer.Screen name="disease-check" options={{ drawerLabel: 'ตรวจโรคพืช' }} />
      <Drawer.Screen name="my-plants" options={{ drawerLabel: 'พืชของฉัน' }} />
      <Drawer.Screen name="reports" options={{ drawerLabel: 'รายงานผล' }} />
      <Drawer.Screen name="experts" options={{ drawerLabel: 'ปรึกษาผู้เชี่ยวชาญ' }} />
      <Drawer.Screen name="settings" options={{ drawerLabel: 'ตั้งค่า' }} />
      <Drawer.Screen
        name="add-plant"
        options={{ drawerLabel: 'เพิ่มพืช', drawerItemStyle: { display: 'none' } }}
      />
      <Drawer.Screen
        name="plant/[id]"
        options={{ drawerLabel: 'รายละเอียดพืช', drawerItemStyle: { display: 'none' } }}
      />
    </Drawer>
  );
}

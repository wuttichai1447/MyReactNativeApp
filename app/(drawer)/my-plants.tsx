import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { DashboardHeader } from '@/components/plant-doc/dashboard-header';
import { usePlants } from '@/contexts/PlantsContext';

export default function MyPlantsScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const router = useRouter();
  const { plants } = usePlants();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <DashboardHeader
        title="พืชของฉัน"
        subtitle="รายการพืชและแปลงของคุณ"
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          style={[styles.addCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
          onPress={() => router.push('/add-plant')}
        >
          <MaterialIcons name="add-circle-outline" size={40} color={colors.tint} />
          <Text style={[styles.addCardText, { color: colors.tint }]}>เพิ่มพืช / แปลงใหม่</Text>
        </Pressable>

        {plants.map((plant) => (
          <Pressable
            key={plant.id}
            style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
            onPress={() => router.push({ pathname: '/plant/[id]', params: { id: plant.id } })}
          >
            <View style={styles.cardTop}>
              <View
                style={[
                  styles.badge,
                  { backgroundColor: (colors[plant.healthColor] ?? colors.success) + '22' },
                ]}
              >
                <Text style={[styles.badgeText, { color: colors[plant.healthColor] ?? colors.success }]}>
                  {plant.health}
                </Text>
              </View>
              <Text style={[styles.lastCheck, { color: colors.icon }]}>ตรวจล่าสุด: {plant.lastCheck}</Text>
            </View>
            <View style={styles.cardBody}>
              <View style={styles.info}>
                <Text style={[styles.plantName, { color: colors.text }]}>{plant.name}</Text>
                <Text style={[styles.plot, { color: colors.icon }]}>{plant.plot}</Text>
                <Text style={[styles.metric, { color: colors.text }]}>ความชื้น {plant.humidity}%</Text>
                <Pressable
                  style={[styles.detailBtn, { backgroundColor: colors.tint }]}
                  onPress={(e) => {
                    e.stopPropagation();
                    router.push({ pathname: '/plant/[id]', params: { id: plant.id } });
                  }}
                >
                  <Text style={styles.detailBtnText}>ดูรายละเอียด</Text>
                  <MaterialIcons name="chevron-right" size={20} color="#000" />
                </Pressable>
              </View>
              <View style={[styles.thumbWrap, { backgroundColor: colors.cardBorder }]}>
                {plant.image ? (
                  <Image source={plant.image} style={styles.thumb} resizeMode="cover" />
                ) : (
                  <MaterialIcons name="grass" size={48} color={colors.icon} />
                )}
              </View>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 40 },
  addCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: 'dashed',
    marginBottom: 16,
  },
  addCardText: { fontSize: 16, fontWeight: '600' },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  badgeText: { fontSize: 13, fontWeight: '600' },
  lastCheck: { fontSize: 12 },
  cardBody: { flexDirection: 'row', gap: 16 },
  info: { flex: 1, gap: 4 },
  plantName: { fontSize: 18, fontWeight: '700' },
  plot: { fontSize: 14 },
  metric: { fontSize: 14 },
  detailBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    marginTop: 8,
  },
  detailBtnText: { color: '#000', fontWeight: '600', fontSize: 14 },
  thumbWrap: {
    width: 80,
    height: 80,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  thumb: { width: 80, height: 80 },
});

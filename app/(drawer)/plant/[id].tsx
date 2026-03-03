import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { DashboardHeader } from '@/components/plant-doc/dashboard-header';
import { usePlants } from '@/contexts/PlantsContext';

export default function PlantDetailScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getPlantById } = usePlants();
  const plant = id ? getPlantById(id) : undefined;

  if (!plant) {
    return (
      <View style={[styles.root, { backgroundColor: colors.background }]}>
        <DashboardHeader title="รายละเอียดพืช" subtitle="" />
        <View style={styles.empty}>
          <Text style={[styles.emptyText, { color: colors.icon }]}>ไม่พบข้อมูลพืช</Text>
          <Pressable style={[styles.backBtn, { backgroundColor: colors.tint }]} onPress={() => router.back()}>
            <Text style={styles.backBtnText}>กลับ</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <DashboardHeader
        title={plant.name}
        subtitle={plant.plot}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <View style={[styles.imageWrap, { backgroundColor: colors.cardBorder }]}>
            {plant.image ? (
              <Image source={plant.image} style={styles.plantImage} resizeMode="cover" />
            ) : (
              <MaterialIcons name="grass" size={80} color={colors.icon} />
            )}
          </View>
          <View style={[styles.badge, { backgroundColor: (colors[plant.healthColor] ?? colors.success) + '22' }]}>
            <Text style={[styles.badgeText, { color: colors[plant.healthColor] ?? colors.success }]}>
              {plant.health}
            </Text>
          </View>
          <Text style={[styles.lastCheck, { color: colors.icon }]}>ตรวจล่าสุด: {plant.lastCheck}</Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>ข้อมูลแปลง</Text>
          <View style={styles.row}>
            <Text style={[styles.label, { color: colors.icon }]}>แปลง</Text>
            <Text style={[styles.value, { color: colors.text }]}>{plant.plot}</Text>
          </View>
          <View style={[styles.row, styles.rowBorder, { borderTopColor: colors.cardBorder }]}>
            <Text style={[styles.label, { color: colors.icon }]}>ความชื้นในดิน</Text>
            <Text style={[styles.value, { color: colors.text }]}>{plant.humidity}%</Text>
          </View>
        </View>

        {plant.notes ? (
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>หมายเหตุ</Text>
            <Text style={[styles.notes, { color: colors.text }]}>{plant.notes}</Text>
          </View>
        ) : null}

        <Pressable
          style={[styles.primaryBtn, { backgroundColor: colors.tint }]}
          onPress={() => router.push('/disease-check')}
        >
          <MaterialIcons name="camera-alt" size={22} color="#000" />
          <Text style={styles.primaryBtnText}>ตรวจโรคพืช</Text>
        </Pressable>

        <Pressable style={[styles.secondaryBtn, { borderColor: colors.cardBorder }]} onPress={() => router.back()}>
          <Text style={[styles.secondaryBtnText, { color: colors.text }]}>กลับไปรายการพืช</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 40 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 16 },
  emptyText: { fontSize: 16 },
  backBtn: { paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  backBtnText: { color: '#000', fontWeight: '600' },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
  },
  imageWrap: {
    width: '100%',
    aspectRatio: 1,
    maxHeight: 240,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: 12,
  },
  plantImage: { width: '100%', height: '100%' },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 8,
  },
  badgeText: { fontSize: 14, fontWeight: '600' },
  lastCheck: { fontSize: 13 },
  cardTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 },
  rowBorder: { borderTopWidth: 1 },
  label: { fontSize: 14 },
  value: { fontSize: 15, fontWeight: '600' },
  notes: { fontSize: 14 },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  primaryBtnText: { color: '#000', fontSize: 16, fontWeight: '700' },
  secondaryBtn: {
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  secondaryBtnText: { fontSize: 15, fontWeight: '600' },
});

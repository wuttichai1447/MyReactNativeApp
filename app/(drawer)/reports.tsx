import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { DashboardHeader } from '@/components/plant-doc/dashboard-header';

const REPORT_ITEMS = [
  {
    id: '1',
    title: 'รายงานสุขภาพพืช',
    subtitle: 'สรุปผลการตรวจและแนวโน้ม',
    icon: 'eco' as const,
    period: '30 วันล่าสุด',
  },
  {
    id: '2',
    title: 'รายงานสภาพอากาศ',
    subtitle: 'อุณหภูมิ ความชื้น แสงแดด',
    icon: 'cloud' as const,
    period: '7 วันล่าสุด',
  },
  {
    id: '3',
    title: 'ประวัติการตรวจโรค',
    subtitle: 'บันทึกการวิเคราะห์โรคพืช',
    icon: 'bug-report' as const,
    period: 'ทั้งหมด',
  },
  {
    id: '4',
    title: 'ตารางการดูแล',
    subtitle: 'งานที่ทำแล้วและค้างทำ',
    icon: 'event' as const,
    period: 'เดือนนี้',
  },
];

export default function ReportsScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const router = useRouter();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <DashboardHeader
        title="รายงานผล"
        subtitle="สถิติและรายงานฟาร์ม"
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[styles.summaryTitle, { color: colors.text }]}>ภาพรวมเดือนนี้</Text>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <MaterialIcons name="check-circle" size={28} color={colors.success} />
              <Text style={[styles.summaryValue, { color: colors.text }]}>24</Text>
              <Text style={[styles.summaryLabel, { color: colors.icon }]}>การตรวจแล้ว</Text>
            </View>
            <View style={styles.summaryItem}>
              <MaterialIcons name="grass" size={28} color={colors.tint} />
              <Text style={[styles.summaryValue, { color: colors.text }]}>3</Text>
              <Text style={[styles.summaryLabel, { color: colors.icon }]}>พืชในระบบ</Text>
            </View>
            <View style={styles.summaryItem}>
              <MaterialIcons name="warning" size={28} color={colors.warning} />
              <Text style={[styles.summaryValue, { color: colors.text }]}>1</Text>
              <Text style={[styles.summaryLabel, { color: colors.icon }]}>ต้องดูแล</Text>
            </View>
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>รายงานตามประเภท</Text>
        {REPORT_ITEMS.map((item) => (
          <Pressable
            key={item.id}
            style={[styles.reportCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
            onPress={() => router.push('/')}
          >
            <View style={[styles.reportIconWrap, { backgroundColor: colors.tint + '22' }]}>
              <MaterialIcons name={item.icon} size={24} color={colors.tint} />
            </View>
            <View style={styles.reportInfo}>
              <Text style={[styles.reportTitle, { color: colors.text }]}>{item.title}</Text>
              <Text style={[styles.reportSubtitle, { color: colors.icon }]}>{item.subtitle}</Text>
              <Text style={[styles.reportPeriod, { color: colors.icon }]}>{item.period}</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color={colors.icon} />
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
  summaryCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 24,
  },
  summaryTitle: { fontSize: 16, fontWeight: '700', marginBottom: 16 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-around' },
  summaryItem: { alignItems: 'center', gap: 8 },
  summaryValue: { fontSize: 22, fontWeight: '700' },
  summaryLabel: { fontSize: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  reportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  reportIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reportInfo: { flex: 1 },
  reportTitle: { fontSize: 16, fontWeight: '600' },
  reportSubtitle: { fontSize: 13, marginTop: 2 },
  reportPeriod: { fontSize: 12, marginTop: 4 },
});

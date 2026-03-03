import { View, Text, StyleSheet, ScrollView, Pressable, Image, Alert } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type Props = { embedded?: boolean };

export function RightSidebar({ embedded }: Props) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const router = useRouter();

  const content = (
    <>
      {/* รายละเอียดแปลง */}
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>รายละเอียดแปลง</Text>
        <View style={[styles.plantImageWrap, { backgroundColor: colors.cardBorder }]}>
          <Image
            source={require('../../assets/images/paen.png')}
            style={styles.plantImage}
            resizeMode="cover"
          />
        </View>
        <Text style={[styles.plantName, { color: colors.text }]}>มอนสเตอร่า</Text>
        <Text style={[styles.plantMeta, { color: colors.icon }]}>พันธุ์ไจแอนท์ - 12 เดือน</Text>
        <View style={styles.metrics}>
          <View style={styles.metric}>
            <MaterialIcons name="water" size={18} color={colors.icon} />
            <Text style={[styles.metricText, { color: colors.text }]}>น้ำ 250ml</Text>
          </View>
          <View style={styles.metric}>
            <MaterialIcons name="thermostat" size={18} color={colors.icon} />
            <Text style={[styles.metricText, { color: colors.text }]}>32°</Text>
          </View>
          <View style={styles.metric}>
            <MaterialIcons name="air" size={18} color={colors.icon} />
            <Text style={[styles.metricText, { color: colors.text }]}>ลม 12km/h</Text>
          </View>
          <View style={styles.metric}>
            <MaterialIcons name="bug-report" size={18} color={colors.icon} />
            <Text style={[styles.metricText, { color: colors.success }]}>ปลอดภัย</Text>
          </View>
        </View>
        <Pressable
          style={[styles.saveBtn, { backgroundColor: colors.tint }]}
          onPress={() => Alert.alert('บันทึกข้อมูล', 'บันทึกข้อมูลแปลงเรียบร้อยแล้ว')}
        >
          <Text style={styles.saveBtnText}>บันทึกข้อมูล</Text>
        </Pressable>
      </View>

      {/* พยากรณ์อากาศ */}
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>พยากรณ์อากาศ</Text>
        <View style={styles.weatherMain}>
          <Text style={[styles.temp, { color: colors.text }]}>28°</Text>
          <Text style={[styles.weatherDesc, { color: colors.icon }]}>ฝนตกปรอยๆ</Text>
        </View>
        <View style={styles.hourlyRow}>
          {['12:00', '14:00', '16:00', '18:00'].map((t) => (
            <View key={t} style={styles.hourlyItem}>
              <MaterialIcons name="cloud" size={24} color={colors.icon} />
              <Text style={[styles.hourlyTime, { color: colors.icon }]}>{t}</Text>
            </View>
          ))}
        </View>
      </View>

      <Pressable style={[styles.helpBtn, { backgroundColor: '#3b82f6' }]} onPress={() => router.push('/experts')}>
        <MaterialIcons name="help-outline" size={24} color="#fff" />
        <Text style={styles.helpBtnText}>Help</Text>
      </Pressable>
    </>
  );

  return embedded ? (
    <View style={styles.content}>{content}</View>
  ) : (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {content}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 100, gap: 16 },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  plantImageWrap: {
    width: '100%',
    height: 120,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
  plantImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  plantName: { fontSize: 16, fontWeight: '700' },
  plantMeta: { fontSize: 13, marginTop: 4 },
  metrics: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 12,
  },
  metric: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  metricText: { fontSize: 13 },
  saveBtn: {
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  saveBtnText: { color: '#000', fontWeight: '600' },
  weatherMain: { alignItems: 'center', marginBottom: 12 },
  temp: { fontSize: 32, fontWeight: '700' },
  weatherDesc: { fontSize: 14, marginTop: 4 },
  hourlyRow: { flexDirection: 'row', justifyContent: 'space-around' },
  hourlyItem: { alignItems: 'center', gap: 4 },
  hourlyTime: { fontSize: 12 },
  helpBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 28,
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  helpBtnText: { color: '#fff', fontWeight: '600' },
});

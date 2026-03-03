import { View, Text, StyleSheet, ScrollView, Pressable, Linking } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { DashboardHeader } from '@/components/plant-doc/dashboard-header';

const EXPERTS = [
  { id: '1', name: 'ดร. วิชัย เกษตรอินทรีย์', role: 'ผู้เชี่ยวชาญโรคพืช', contact: 'โทร / Line' },
  { id: '2', name: 'อ. มารี นักวิจัย', role: 'ศูนย์วิจัยข้าว', contact: 'โทร / Line' },
  { id: '3', name: 'คุณสมชาย ที่ปรึกษา', role: 'เกษตรอัจฉริยะ', contact: 'โทร / Line' },
];

export default function ExpertsScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];

  const handleConsult = (expert: (typeof EXPERTS)[0]) => {
    // ในแอปจริงอาจเปิดหน้าพูดคุย หรือโทร / Line
    Linking.openURL('https://line.me').catch(() => {});
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <DashboardHeader
        title="ปรึกษาผู้เชี่ยวชาญ"
        subtitle="เชื่อมต่อกับผู้เชี่ยวชาญด้านเกษตร"
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.introCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <MaterialIcons name="support-agent" size={40} color={colors.tint} />
          <Text style={[styles.introText, { color: colors.text }]}>
            ส่งคำถามหรือรูปภาพพืชที่มีปัญหา ให้ผู้เชี่ยวชาญช่วยวิเคราะห์และให้คำแนะนำ
          </Text>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>ผู้เชี่ยวชาญแนะนำ</Text>
        {EXPERTS.map((expert) => (
          <View
            key={expert.id}
            style={[styles.expertCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
          >
            <View style={[styles.avatar, { backgroundColor: colors.cardBorder }]}>
              <MaterialIcons name="person" size={28} color={colors.icon} />
            </View>
            <View style={styles.expertInfo}>
              <Text style={[styles.expertName, { color: colors.text }]}>{expert.name}</Text>
              <Text style={[styles.expertRole, { color: colors.icon }]}>{expert.role}</Text>
              <Text style={[styles.expertContact, { color: colors.icon }]}>{expert.contact}</Text>
            </View>
            <Pressable
              style={[styles.consultBtn, { borderColor: colors.tint }]}
              onPress={() => handleConsult(expert)}
            >
              <Text style={[styles.consultBtnText, { color: colors.tint }]}>ปรึกษา</Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 40 },
  introCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 24,
  },
  introText: { flex: 1, fontSize: 14 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  expertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  expertInfo: { flex: 1 },
  expertName: { fontSize: 16, fontWeight: '600' },
  expertRole: { fontSize: 13, marginTop: 2 },
  expertContact: { fontSize: 12, marginTop: 2 },
  consultBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
  consultBtnText: { fontSize: 14, fontWeight: '600' },
});

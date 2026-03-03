import { View, Text, StyleSheet, Pressable } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export function AIDiseaseUpload() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const router = useRouter();

  return (
    <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
      <View style={styles.sectionHead}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>ตรวจสอบโรคพืชด้วย AI</Text>
        <Pressable style={[styles.cameraBtn, { borderColor: colors.tint }]} onPress={() => router.push('/disease-check')}>
          <MaterialIcons name="camera-alt" size={20} color={colors.tint} />
          <Text style={[styles.cameraBtnText, { color: colors.tint }]}>ถ่ายรูปใหม่</Text>
        </Pressable>
      </View>
      <Text style={[styles.subtitle, { color: colors.icon }]}>
        อัปโหลดรูปภาพใบพืชที่มีปัญหา หรือถ่ายรูปใหม่เพื่อให้ AI วิเคราะห์อาการ
      </Text>
      <Pressable
        style={[styles.dropZone, { borderColor: colors.cardBorder, backgroundColor: colors.background }]}
        onPress={() => router.push('/disease-check')}
      >
        <MaterialIcons name="cloud-upload" size={48} color={colors.icon} />
        <Text style={[styles.dropText, { color: colors.text }]}>ลากและวางรูปภาพที่นี่</Text>
        <Text style={[styles.dropHint, { color: colors.icon }]}>
          หรือคลิกเพื่อเลือกไฟล์จากอุปกรณ์ (JPG, PNG สูงสุด 5MB)
        </Text>
        <Pressable style={[styles.galleryBtn, { backgroundColor: colors.card }]} onPress={() => router.push('/disease-check')}>
          <Text style={[styles.galleryBtnText, { color: colors.text }]}>เลือกไฟล์จากแกลเลอรี่</Text>
        </Pressable>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginHorizontal: 16,
    marginBottom: 20,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  sectionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: { fontSize: 18, fontWeight: '700' },
  cameraBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  cameraBtnText: { fontSize: 14, fontWeight: '600' },
  subtitle: { fontSize: 14, marginBottom: 16 },
  dropZone: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    gap: 8,
  },
  dropText: { fontSize: 16, fontWeight: '600' },
  dropHint: { fontSize: 13 },
  galleryBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
    marginTop: 8,
  },
  galleryBtnText: { fontSize: 14 },
});

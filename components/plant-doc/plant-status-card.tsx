import React from 'react';
import { View, Text, StyleSheet, Pressable, Image, ImageSourcePropType } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type PlantStatusCardProps = {
  /** รูปพืช จาก require('@/assets/...') หรือ { uri: 'https://...' } */
  imageSource?: ImageSourcePropType;
};

export function PlantStatusCard({ imageSource }: PlantStatusCardProps = {}) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const router = useRouter();
  const [imageError, setImageError] = React.useState(false);
  const showImage = imageSource && !imageError;

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
      <View style={styles.topRow}>
        <View style={[styles.badge, { backgroundColor: colors.success + '22' }]}>
          <Text style={[styles.badgeText, { color: colors.success }]}>สุขภาพดีเยี่ยม</Text>
        </View>
        <Text style={[styles.lastCheck, { color: colors.icon }]}>
          ตรวจล่าสุด: 10 นาทีที่แล้ว
        </Text>
      </View>
      <View style={styles.content}>
        <View style={styles.left}>
          <Text style={[styles.plantName, { color: colors.text }]}>ข้าวหอมมะลิ</Text>
          <Text style={[styles.location, { color: colors.icon }]}>แปลงที่ 1 - ทิศเหนือ</Text>
          <View style={styles.metrics}>
            <Text style={[styles.metric, { color: colors.text }]}>ความชื้น 82%</Text>
            <Text style={[styles.metric, { color: colors.text }]}>ความสมบูรณ์ 96%</Text>
          </View>
          <Pressable style={[styles.primaryBtn, { backgroundColor: colors.tint }]} onPress={() => router.push('/my-plants')}>
            <Text style={styles.primaryBtnText}>ดูรายละเอียด</Text>
            <MaterialIcons name="chevron-right" size={20} color="#000" />
          </Pressable>
          <Pressable onPress={() => router.push('/reports')}>
            <Text style={[styles.historyLink, { color: colors.tint }]}>ประวัติ</Text>
          </Pressable>
        </View>
        <View style={[styles.imageWrap, { backgroundColor: colors.cardBorder }]}>
          {showImage ? (
            <Image
              source={imageSource}
              style={[styles.plantImage, { backgroundColor: colors.cardBorder }]}
              resizeMode="cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <MaterialIcons name="grass" size={64} color={colors.icon} />
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    overflow: 'hidden',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: { fontSize: 13, fontWeight: '600' },
  lastCheck: { fontSize: 12 },
  content: { flexDirection: 'row', gap: 16 },
  left: { flex: 1, gap: 6 },
  plantName: { fontSize: 18, fontWeight: '700' },
  location: { fontSize: 14 },
  metrics: { flexDirection: 'row', gap: 16, marginVertical: 4 },
  metric: { fontSize: 14 },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    marginTop: 8,
  },
  primaryBtnText: { color: '#000', fontWeight: '600', fontSize: 14 },
  historyLink: { fontSize: 14, marginTop: 8 },
  imageWrap: {
    width: 120,
    height: 120,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  plantImage: {
    width: 120,
    height: 120,
    borderRadius: 12,
  },
});

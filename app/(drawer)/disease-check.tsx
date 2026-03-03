import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  ActivityIndicator,
  Alert,
  ImageSourcePropType,
} from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import * as ImagePicker from 'expo-image-picker';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { DashboardHeader } from '@/components/plant-doc/dashboard-header';

type AnalysisResult = {
  status: 'idle' | 'analyzing' | 'done';
  message?: string;
  suggestion?: string;
};

export default function DiseaseCheckScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const [image, setImage] = useState<ImageSourcePropType | null>(null);
  const [result, setResult] = useState<AnalysisResult>({ status: 'idle' });

  const pickImage = async (useCamera: boolean) => {
    const { status } = useCamera
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('ต้องการสิทธิ์', 'กรุณาอนุญาตการเข้าถึงกล้องหรือแกลเลอรี่');
      return;
    }
    const pickerResult = useCamera
      ? await ImagePicker.launchCameraAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
        })
      : await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
        });
    if (!pickerResult.canceled && pickerResult.assets[0]) {
      setImage({ uri: pickerResult.assets[0].uri });
      setResult({ status: 'idle' });
    }
  };

  const runAnalysis = () => {
    if (!image) {
      Alert.alert('เลือกรูป', 'กรุณาอัปโหลดหรือถ่ายรูปใบพืชก่อนวิเคราะห์');
      return;
    }
    setResult({ status: 'analyzing' });
    setTimeout(() => {
      setResult({
        status: 'done',
        message: 'ไม่พบอาการโรคชัดเจน',
        suggestion: 'แนะนำให้สังเกตความชื้นในดินและแสงแดดอย่างต่อเนื่อง',
      });
    }, 2000);
  };

  const clearImage = () => {
    setImage(null);
    setResult({ status: 'idle' });
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <DashboardHeader
        title="ตรวจโรคพืช"
        subtitle="อัปโหลดรูปหรือถ่ายรูปใบพืชเพื่อวิเคราะห์"
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <View style={styles.buttonRow}>
            <Pressable
              style={[styles.primaryBtn, { borderColor: colors.tint }]}
              onPress={() => pickImage(true)}
            >
              <MaterialIcons name="camera-alt" size={22} color={colors.tint} />
              <Text style={[styles.primaryBtnText, { color: colors.tint }]}>ถ่ายรูป</Text>
            </Pressable>
            <Pressable
              style={[styles.primaryBtn, { borderColor: colors.tint }]}
              onPress={() => pickImage(false)}
            >
              <MaterialIcons name="photo-library" size={22} color={colors.tint} />
              <Text style={[styles.primaryBtnText, { color: colors.tint }]}>เลือกจากแกลเลอรี่</Text>
            </Pressable>
          </View>

          {image && (
            <View style={[styles.previewWrap, { borderColor: colors.cardBorder }]}>
              <Image source={image} style={styles.previewImage} resizeMode="cover" />
              <Pressable style={[styles.clearBtn, { backgroundColor: colors.danger }]} onPress={clearImage}>
                <MaterialIcons name="close" size={20} color="#fff" />
                <Text style={styles.clearBtnText}>ลบรูป</Text>
              </Pressable>
            </View>
          )}

          <Pressable
            style={[styles.analyzeBtn, { backgroundColor: colors.tint }]}
            onPress={runAnalysis}
            disabled={!image || result.status === 'analyzing'}
          >
            {result.status === 'analyzing' ? (
              <>
                <ActivityIndicator size="small" color="#000" />
                <Text style={styles.analyzeBtnText}>กำลังวิเคราะห์...</Text>
              </>
            ) : (
              <>
                <MaterialIcons name="search" size={22} color="#000" />
                <Text style={styles.analyzeBtnText}>วิเคราะห์โรค</Text>
              </>
            )}
          </Pressable>

          {result.status === 'done' && result.message && (
            <View style={[styles.resultCard, { backgroundColor: colors.background, borderColor: colors.cardBorder }]}>
              <View style={[styles.resultBadge, { backgroundColor: colors.success + '22' }]}>
                <MaterialIcons name="check-circle" size={20} color={colors.success} />
                <Text style={[styles.resultTitle, { color: colors.success }]}>ผลการวิเคราะห์</Text>
              </View>
              <Text style={[styles.resultMessage, { color: colors.text }]}>{result.message}</Text>
              {result.suggestion && (
                <Text style={[styles.resultSuggestion, { color: colors.icon }]}>{result.suggestion}</Text>
              )}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 40 },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  buttonRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  primaryBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  primaryBtnText: { fontSize: 15, fontWeight: '600' },
  previewWrap: {
    width: '100%',
    aspectRatio: 1,
    maxHeight: 280,
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 16,
  },
  previewImage: { width: '100%', height: '100%' },
  clearBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  clearBtnText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  analyzeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 16,
  },
  analyzeBtnText: { color: '#000', fontSize: 16, fontWeight: '700' },
  resultCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
  },
  resultBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 12,
  },
  resultTitle: { fontSize: 14, fontWeight: '700' },
  resultMessage: { fontSize: 16, fontWeight: '600' },
  resultSuggestion: { fontSize: 14, marginTop: 8 },
});

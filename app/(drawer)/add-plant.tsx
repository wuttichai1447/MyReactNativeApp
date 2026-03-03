import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { DashboardHeader } from '@/components/plant-doc/dashboard-header';
import { usePlants } from '@/contexts/PlantsContext';

export default function AddPlantScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const router = useRouter();
  const { addPlant } = usePlants();
  const [name, setName] = useState('');
  const [plot, setPlot] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = () => {
    const trimmedName = name.trim();
    const trimmedPlot = plot.trim();
    if (!trimmedName) {
      Alert.alert('กรอกข้อมูล', 'กรุณากรอกชื่อพืช');
      return;
    }
    if (!trimmedPlot) {
      Alert.alert('กรอกข้อมูล', 'กรุณากรอกชื่อแปลงหรือตำแหน่ง');
      return;
    }
    addPlant({
      name: trimmedName,
      plot: trimmedPlot,
      health: 'สมบูรณ์ดี',
      healthColor: 'success',
      humidity: 0,
      lastCheck: 'ยังไม่เคยตรวจ',
      image: null,
      notes: notes.trim() || undefined,
    });
    Alert.alert('เพิ่มพืชเรียบร้อย', `เพิ่ม "${trimmedName}" เข้ารายการแล้ว`, [
      { text: 'ตกลง', onPress: () => router.replace('/my-plants') },
    ]);
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <DashboardHeader
        title="เพิ่มพืช / แปลงใหม่"
        subtitle="กรอกข้อมูลพืชหรือแปลงที่ต้องการเพิ่ม"
      />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={80}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
            <Text style={[styles.label, { color: colors.text }]}>ชื่อพืช *</Text>
            <TextInput
              style={[styles.input, { backgroundColor: colors.background, borderColor: colors.cardBorder, color: colors.text }]}
              placeholder="เช่น ข้าวหอมมะลิ มอนสเตอร่า"
              placeholderTextColor={colors.icon}
              value={name}
              onChangeText={setName}
              autoCapitalize="none"
            />
            <Text style={[styles.label, { color: colors.text }]}>แปลง / ตำแหน่ง *</Text>
            <TextInput
              style={[styles.input, { backgroundColor: colors.background, borderColor: colors.cardBorder, color: colors.text }]}
              placeholder="เช่น แปลงที่ 1 - ทิศเหนือ"
              placeholderTextColor={colors.icon}
              value={plot}
              onChangeText={setPlot}
            />
            <Text style={[styles.label, { color: colors.text }]}>หมายเหตุ (ไม่บังคับ)</Text>
            <TextInput
              style={[
                styles.input,
                styles.inputMultiline,
                { backgroundColor: colors.background, borderColor: colors.cardBorder, color: colors.text },
              ]}
              placeholder="บันทึกเพิ่มเติมเกี่ยวกับพืชหรือแปลงนี้"
              placeholderTextColor={colors.icon}
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={3}
            />
          </View>

          <Pressable style={[styles.submitBtn, { backgroundColor: colors.tint }]} onPress={handleSubmit}>
            <MaterialIcons name="add-circle" size={22} color="#000" />
            <Text style={styles.submitBtnText}>เพิ่มพืช</Text>
          </Pressable>

          <Pressable style={[styles.cancelBtn, { borderColor: colors.cardBorder }]} onPress={() => router.back()}>
            <Text style={[styles.cancelBtnText, { color: colors.text }]}>ยกเลิก</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 40 },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
  },
  label: { fontSize: 15, fontWeight: '600', marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  inputMultiline: { minHeight: 80, textAlignVertical: 'top' },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  submitBtnText: { color: '#000', fontSize: 16, fontWeight: '700' },
  cancelBtn: {
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  cancelBtnText: { fontSize: 15, fontWeight: '600' },
});

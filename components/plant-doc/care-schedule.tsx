import { View, Text, StyleSheet, Pressable } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const TASKS = [
  { date: '12 ต.ค.', title: 'ใส่ปุ๋ยแปลงนาข้าว', detail: 'สูตร 16-16-8 (08:00-10:00)' },
  { date: '14 ต.ค.', title: 'ฉีดพ่นสารชีวภัณฑ์', detail: 'ป้องกันหนอนกอ (16:00-17:30)' },
  { date: '15 ต.ค.', title: 'ตรวจสอบระบบนํ้า', detail: 'แปลงผักไฮโดรโปนิกส์' },
];

export function CareSchedule() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const router = useRouter();

  return (
    <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
      <View style={styles.sectionHead}>
        <Text style={[styles.title, { color: colors.text }]}>ตารางการดูแล</Text>
        <Pressable onPress={() => router.push('/reports')}>
          <Text style={[styles.calendarLink, { color: colors.tint }]}>ดูปฏิทิน</Text>
        </Pressable>
      </View>
      {TASKS.map((task) => (
        <View
          key={task.date + task.title}
          style={[styles.taskRow, { borderTopColor: colors.cardBorder }]}
        >
          <View>
            <Text style={[styles.taskDate, { color: colors.icon }]}>{task.date}</Text>
            <Text style={[styles.taskTitle, { color: colors.text }]}>{task.title}</Text>
            <Text style={[styles.taskDetail, { color: colors.icon }]}>{task.detail}</Text>
          </View>
          <Pressable style={styles.checkbox}>
            <MaterialIcons name="radio-button-unchecked" size={24} color={colors.icon} />
          </Pressable>
        </View>
      ))}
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
    marginBottom: 12,
  },
  title: { fontSize: 18, fontWeight: '700' },
  calendarLink: { fontSize: 14, fontWeight: '600' },
  taskRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  taskDate: { fontSize: 12 },
  taskTitle: { fontSize: 15, fontWeight: '600', marginTop: 2 },
  taskDetail: { fontSize: 13, marginTop: 2 },
  checkbox: { padding: 4 },
});

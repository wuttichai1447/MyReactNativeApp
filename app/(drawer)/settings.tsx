import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Switch } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { DashboardHeader } from '@/components/plant-doc/dashboard-header';

export default function SettingsScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const [notifications, setNotifications] = useState(true);
  const [weeklyReport, setWeeklyReport] = useState(false);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <DashboardHeader
        title="ตั้งค่า"
        subtitle="การตั้งค่าแอปและบัญชี"
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.sectionTitle, { color: colors.icon }]}>การแสดงผล</Text>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <View style={styles.row}>
            <MaterialIcons name="dark-mode" size={22} color={colors.icon} />
            <Text style={[styles.rowLabel, { color: colors.text }]}>โหมดมืด</Text>
            <Text style={[styles.rowValue, { color: colors.icon }]}>
              {colorScheme === 'dark' ? 'เปิด' : 'ปิด'} (ตามระบบ)
            </Text>
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.icon }]}>การแจ้งเตือน</Text>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <View style={styles.row}>
            <MaterialIcons name="notifications" size={22} color={colors.icon} />
            <Text style={[styles.rowLabel, { color: colors.text }]}>แจ้งเตือนการตรวจพืช</Text>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: colors.cardBorder, true: colors.tint + '88' }}
              thumbColor={notifications ? colors.tint : colors.icon}
            />
          </View>
          <View style={[styles.row, styles.rowBorder, { borderTopColor: colors.cardBorder }]}>
            <MaterialIcons name="summarize" size={22} color={colors.icon} />
            <Text style={[styles.rowLabel, { color: colors.text }]}>รายงานสรุปรายสัปดาห์</Text>
            <Switch
              value={weeklyReport}
              onValueChange={setWeeklyReport}
              trackColor={{ false: colors.cardBorder, true: colors.tint + '88' }}
              thumbColor={weeklyReport ? colors.tint : colors.icon}
            />
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.icon }]}>บัญชี</Text>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Pressable style={styles.row}>
            <MaterialIcons name="person" size={22} color={colors.icon} />
            <Text style={[styles.rowLabel, { color: colors.text }]}>โปรไฟล์</Text>
            <MaterialIcons name="chevron-right" size={22} color={colors.icon} />
          </Pressable>
          <Pressable style={[styles.row, styles.rowBorder, { borderTopColor: colors.cardBorder }]}>
            <MaterialIcons name="lock" size={22} color={colors.icon} />
            <Text style={[styles.rowLabel, { color: colors.text }]}>ความเป็นส่วนตัวและความปลอดภัย</Text>
            <MaterialIcons name="chevron-right" size={22} color={colors.icon} />
          </Pressable>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.icon }]}>เกี่ยวกับ</Text>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <View style={styles.row}>
            <MaterialIcons name="info-outline" size={22} color={colors.icon} />
            <Text style={[styles.rowLabel, { color: colors.text }]}>เวอร์ชันแอป</Text>
            <Text style={[styles.rowValue, { color: colors.icon }]}>1.0.0</Text>
          </View>
          <Pressable style={[styles.row, styles.rowBorder, { borderTopColor: colors.cardBorder }]}>
            <MaterialIcons name="description" size={22} color={colors.icon} />
            <Text style={[styles.rowLabel, { color: colors.text }]}>ข้อกำหนดและนโยบาย</Text>
            <MaterialIcons name="chevron-right" size={22} color={colors.icon} />
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 40 },
  sectionTitle: { fontSize: 13, fontWeight: '600', marginBottom: 8, marginTop: 16 },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
  },
  rowBorder: { borderTopWidth: 1 },
  rowLabel: { flex: 1, fontSize: 16 },
  rowValue: { fontSize: 14 },
});

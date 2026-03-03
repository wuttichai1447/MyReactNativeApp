import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const DATA = [
  { label: 'สุขภาพดี', percent: 55, color: '#22c55e' },
  { label: 'เพลี้ยกระโดด', percent: 26, color: '#f97316' },
  { label: 'ราสนิม', percent: 19, color: '#ef4444' },
];

const RING_SIZE = 112;
const RING_STROKE = 12;

export function DiseaseStats() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];

  return (
    <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
      <Text style={[styles.title, { color: colors.text }]}>สถิติโรคพืชที่พบ</Text>
      <View style={styles.chartRow}>
        {/* วง ring สีเขียวเป็นจุดเด่น แล้วมี legend ด้านขวา */}
        <View style={styles.ringWrap}>
          <View
            style={[
              styles.ring,
              {
                width: RING_SIZE,
                height: RING_SIZE,
                borderRadius: RING_SIZE / 2,
                borderWidth: RING_STROKE,
                borderColor: '#22c55e',
              },
            ]}
          >
            <View
              style={[
                styles.ringHole,
                {
                  width: RING_SIZE - RING_STROKE * 2,
                  height: RING_SIZE - RING_STROKE * 2,
                  borderRadius: (RING_SIZE - RING_STROKE * 2) / 2,
                  backgroundColor: colors.card,
                },
              ]}
            />
          </View>
        </View>
        <View style={styles.legend}>
          {DATA.map((d) => (
            <View key={d.label} style={styles.legendRow}>
              <View style={[styles.dot, { backgroundColor: d.color }]} />
              <View style={styles.legendBody}>
                <View style={styles.legendHead}>
                  <Text style={[styles.legendLabel, { color: colors.text }]} numberOfLines={1}>
                    {d.label}
                  </Text>
                  <Text style={[styles.percent, { color: colors.text }]}>{d.percent}%</Text>
                </View>
                <View style={[styles.barTrack, { backgroundColor: colors.cardBorder }]}>
                  <View
                    style={[
                      styles.barFill,
                      { width: `${d.percent}%`, backgroundColor: d.color },
                    ]}
                  />
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginHorizontal: 16,
    marginBottom: 20,
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
    overflow: 'hidden',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    letterSpacing: 0.2,
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  },
  ringWrap: {
    width: RING_SIZE,
    height: RING_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringHole: {
    position: 'absolute',
  },
  legend: {
    flex: 1,
    gap: 12,
    minWidth: 0,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 6,
  },
  legendBody: {
    flex: 1,
    minWidth: 0,
    gap: 6,
  },
  legendHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  legendLabel: {
    fontSize: 15,
    flex: 1,
    minWidth: 0,
  },
  percent: {
    fontSize: 15,
    fontWeight: '700',
  },
  barTrack: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 3,
  },
});

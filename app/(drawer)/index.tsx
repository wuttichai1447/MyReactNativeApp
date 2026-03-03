import { View, ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { DashboardHeader } from '@/components/plant-doc/dashboard-header';
import { SearchAndFilters } from '@/components/plant-doc/search-and-filters';
import { PlantStatusCard } from '@/components/plant-doc/plant-status-card';
import { MetricCards } from '@/components/plant-doc/metric-cards';
import { AIDiseaseUpload } from '@/components/plant-doc/ai-disease-upload';
import { DiseaseStats } from '@/components/plant-doc/disease-stats';
import { CareSchedule } from '@/components/plant-doc/care-schedule';
import { RightSidebar } from '@/components/plant-doc/right-sidebar';

export default function DashboardScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const { width } = useWindowDimensions();
  const twoColumns = width >= 900;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={twoColumns ? styles.row : styles.column}>
        <View style={styles.main}>
          <DashboardHeader />
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <SearchAndFilters />
            <PlantStatusCard imageSource={require('../../assets/images/plant-card-icon.png')} />
            <MetricCards />
            <AIDiseaseUpload />
            <DiseaseStats />
            <CareSchedule />
            {!twoColumns && <RightSidebar embedded />}
          </ScrollView>
        </View>
        {twoColumns && (
          <View style={styles.sidebar}>
            <RightSidebar />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  row: { flex: 1, flexDirection: 'row' },
  column: { flex: 1 },
  main: { flex: 1, minWidth: 0 },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 24 },
  sidebar: {
    width: 320,
    maxWidth: 360,
    borderLeftWidth: 1,
    borderLeftColor: 'rgba(255,255,255,0.06)',
  },
});

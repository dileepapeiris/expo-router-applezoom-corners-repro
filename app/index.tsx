import { ScrollView, StyleSheet } from 'react-native';

import { ZoomCard } from '../components/ZoomCard';

export default function ListScreen() {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic">
      <ZoomCard href="/detail" label="Zoom (with Link.AppleZoomTarget)" />
      <ZoomCard href="/detail-no-target" label="Zoom (without Link.AppleZoomTarget)" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f4f1ec' },
  content: { padding: 20, gap: 20 },
});

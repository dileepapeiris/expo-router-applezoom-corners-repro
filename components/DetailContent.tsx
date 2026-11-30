import { Link } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

const placeholder = require('../assets/placeholder.png');

export function DetailContent({ withTarget }: { withTarget: boolean }) {
  const image = (
    <View collapsable={false} style={styles.imageWrap}>
      <Image source={placeholder} style={styles.image} />
    </View>
  );
  return (
    <ScrollView style={styles.screen} contentInsetAdjustmentBehavior="never" bounces={false}>
      <View style={styles.backdrop}>
        {withTarget ? <Link.AppleZoomTarget>{image}</Link.AppleZoomTarget> : image}
      </View>
      <View style={styles.body}>
        <Text style={styles.title}>Detail</Text>
        <Text style={styles.text}>
          Watch the top corners as the zoom settles. The dark backdrop reaches full size, but the
          corners stay rounded for about half a second and show the list screen behind.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f4f1ec' },
  backdrop: { backgroundColor: '#2a2118', paddingTop: 120, paddingBottom: 40, alignItems: 'center' },
  imageWrap: { width: 240, height: 240, borderRadius: 12, overflow: 'hidden' },
  image: { width: '100%', height: '100%' },
  body: { padding: 20, gap: 12 },
  title: { fontSize: 24, fontWeight: '700', color: '#1c1c1e' },
  text: { fontSize: 16, lineHeight: 22, color: '#3a3a3c' },
});

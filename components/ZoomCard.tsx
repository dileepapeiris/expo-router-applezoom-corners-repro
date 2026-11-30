import { Link } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

const placeholder = require('../assets/placeholder.png');

type Props = { href: '/detail' | '/detail-no-target'; label: string };

export function ZoomCard({ href, label }: Props) {
  return (
    <Link href={href} asChild>
      <Link.Trigger>
        <Pressable style={styles.card}>
          <Link.AppleZoom>
            <View collapsable={false} style={styles.imageWrap}>
              <Image source={placeholder} style={styles.image} />
            </View>
          </Link.AppleZoom>
          <Text style={styles.label}>{label}</Text>
        </Pressable>
      </Link.Trigger>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#ffffff', borderRadius: 16, padding: 12, gap: 10 },
  imageWrap: { width: 160, height: 160, borderRadius: 12, overflow: 'hidden' },
  image: { width: '100%', height: '100%' },
  label: { fontSize: 16, fontWeight: '600', color: '#1c1c1e' },
});

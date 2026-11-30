import { Stack } from 'expo-router';

const detailOptions = {
  headerShown: true,
  headerTransparent: true,
  headerStyle: { backgroundColor: 'transparent' },
  title: '',
} as const;

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'List' }} />
      <Stack.Screen name="detail" options={detailOptions} />
      <Stack.Screen name="detail-no-target" options={detailOptions} />
    </Stack>
  );
}

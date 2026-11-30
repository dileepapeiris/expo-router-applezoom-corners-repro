import { DefaultTheme, Stack, ThemeProvider } from 'expo-router';

const detailOptions = {
  headerShown: true,
  headerTransparent: true,
  headerStyle: { backgroundColor: 'transparent' },
  title: '',
} as const;

const theme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: 'transparent' },
};

export default function RootLayout() {
  return (
    <ThemeProvider value={theme}>
      <Stack>
        <Stack.Screen name="index" options={{ title: 'List' }} />
        <Stack.Screen name="detail" options={detailOptions} />
        <Stack.Screen name="detail-no-target" options={detailOptions} />
      </Stack>
    </ThemeProvider>
  );
}

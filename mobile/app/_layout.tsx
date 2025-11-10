import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { I18nManager } from 'react-native';

export default function RootLayout() {
  useEffect(() => {
    I18nManager.allowRTL(true);
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack>
        <Stack.Screen name="index" options={{ title: 'PreplyLoc' }} />
        <Stack.Screen name="tutors" options={{ title: 'Tutors' }} />
        <Stack.Screen name="booking" options={{ title: 'Book lesson' }} />
        <Stack.Screen name="messaging" options={{ title: 'Messages' }} />
      </Stack>
    </SafeAreaProvider>
  );
}

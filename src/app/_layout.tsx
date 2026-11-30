import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerBackTitle: 'Back' }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="auth" options={{ title: 'Patient Sign In' }} />
        <Stack.Screen name="doctors" options={{ title: 'Doctors' }} />
        <Stack.Screen name="appointments" options={{ title: 'Appointments' }} />
        <Stack.Screen name="lab" options={{ title: 'Lab Reports' }} />
        <Stack.Screen name="pharmacy" options={{ title: 'Pharmacy' }} />
        <Stack.Screen name="emergency" options={{ title: 'Emergency' }} />
        <Stack.Screen name="notices" options={{ title: 'Hospital Notices' }} />
        <Stack.Screen name="offers" options={{ title: 'Health Offers' }} />
        <Stack.Screen name="careers" options={{ title: 'Careers' }} />
      </Stack>
    </>
  );
}

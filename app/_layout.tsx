import React from "react";
import { Stack } from "expo-router";
import { Provider as PaperProvider } from "react-native-paper";
// Removed SafeAreaProvider since it's handled internally or in the (tabs)/_layout.tsx

export default function RootLayout() {
  return (
    // Keep PaperProvider as it's necessary for react-native-paper components (like Appbar)
    <PaperProvider>
      <Stack screenOptions={{ headerShown: false }}>
        {/* This Stack.Screen renders your (tabs)/_layout.tsx, which handles the main SafeAreaView */}
        <Stack.Screen name="(tabs)" />
      </Stack>
    </PaperProvider>
  );
}

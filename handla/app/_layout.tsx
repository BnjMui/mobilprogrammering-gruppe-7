import { useEffect } from "react";
import { Stack } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function RootLayout() {
  // Load the Ionicons font once so every screen can render icons without flashing placeholders.
  useEffect(() => {
    Ionicons.loadFont().catch(console.error);
  }, []);

  return (
    <Stack>
      <Stack.Screen name="(home)" />
    </Stack>
  );
}

import { useEffect } from "react";
import { Stack } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function RootLayout() {
  // last ned Ionicons-fonten en gang slik at alle skjermer kan rendre ikoner uten å vise plassholdere.
  useEffect(() => {
    Ionicons.loadFont().catch(console.error);
  }, []);

  return (
    <Stack>
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(home)" options={{ headerShown: false }} />
      <Stack.Screen
        name="productListScreen"
        options={{
          headerBackTitle: "Tilbake",
          title: "Produkter",
        }}
      />
      <Stack.Screen
        name="shoppinglist-detail"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="createShoppingList"
        options={{ headerShown: false }}
      />
    </Stack>
  );
}

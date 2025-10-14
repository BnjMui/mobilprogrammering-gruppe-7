import { Button, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";

// Fremtidig: erstatt denne plassholder-siden med en FlatList som henter lister fra API.

export default function ShoppingListsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Shopping list side er her!</Text>
      <Button
        title="Åpne testside"
        onPress={() => router.push("/shoppinglists-test")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
});

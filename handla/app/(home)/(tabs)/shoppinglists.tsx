import { Button, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";

//fremtidig: erstatt denne plassholder-skjermen med en FlatList som viser handlelister hentet fra backend.

export default function ShoppingListsSceen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Shopping list side er her!</Text>
      <Button
        title="Åpne testside"
        onPress={() => router.push("/(home)/shoppinglists-test")}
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

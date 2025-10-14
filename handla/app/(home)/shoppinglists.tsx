import { Button, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import ListsScreen from "../../components/lists/ListsScreen";

// Fremtidig: erstatt denne plassholder-siden med en FlatList som henter lister fra API.

export default function ShoppingListsScreen() {
  const router = useRouter();

  return (
    <ListsScreen/>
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

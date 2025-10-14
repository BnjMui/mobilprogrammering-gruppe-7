import { Button, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import ListsScreen from "../../components/lists/ListsScreen";
import { SafeAreaView } from "react-native-safe-area-context";
import CreateShoppingList from "../../components/lists/CreateShoppingList";

// Fremtidig: erstatt denne plassholder-siden med en FlatList som henter lister fra API.

export default function ShoppingListsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView>
      <Button title="+ Handleliste" onPress={() => {router.navigate("/createShoppingList")}} />
    </SafeAreaView>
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

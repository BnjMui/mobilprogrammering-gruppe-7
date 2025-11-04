import { StyleSheet, Text, View } from "react-native";
import ListsScreen from "../../components/lists/ListsScreen";
import { SafeAreaView } from "react-native-safe-area-context";

// Fremtidig: erstatt denne plassholder-siden med en FlatList som henter lister fra API.

export default function ShoppingListsScreen() {

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Handlelister</Text>

      <View style={styles.content}>
        <ListsScreen />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 16,
  },
});

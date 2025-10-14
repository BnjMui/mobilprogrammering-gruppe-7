import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, TextInput, View } from "react-native";

export default function SearchBar() {
  return (
    <View style={styles.searchBar}>
      <Pressable>
        <Ionicons name="search-outline" />
      </Pressable>
      <TextInput style={styles.searchBarText} placeholder="Search" />
      <Pressable>
        <Ionicons name="barcode-outline" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  searchBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    padding: 10,
    backgroundColor: "lightgray",
    borderRadius: 16,
    gap: "3%",
  },
  searchBarText: {
    flex: 1,
  },
});

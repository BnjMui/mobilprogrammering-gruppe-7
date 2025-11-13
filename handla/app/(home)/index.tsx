import { ScrollView, StyleSheet, View } from "react-native";
import SearchBar from "../../components/lists/SearchBar";
import { useRouter } from "expo-router";
import RecentLists from "../../components/lists/RecentLists";
import Dashboard from "../../components/Dashboard";
import VarerPaTilbud from "../../components/VarerPaTilbud";

export default function App() {
  const router = useRouter();
  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Dashboard />
        <RecentLists />
        <SearchBar
          placeholder="Søk etter produkter"
          onPress={() => router.push("productListScreen")}
        />
        <VarerPaTilbud />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    alignItems: "center",
    padding: 20,
    paddingTop: 50,
    paddingBottom: 100,
  },
});

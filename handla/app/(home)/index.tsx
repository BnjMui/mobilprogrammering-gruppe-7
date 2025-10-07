import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, TextInput, View } from "react-native";
import SearchBar from "../../components/SearchBar";
import Dashboard from "../../components/Dashboard";

const dummyData = {};

export default function App() {
  return (
    <View style={styles.container}>
      <SearchBar />
      {/* 
      --------------TODO--------------
      - Lage dashboard komponent
      - Lage tilbud komponent
      --------------------------------
       */}
      <View style={styles.mainView}>
        <Dashboard />

        <View>
          <Text>Ukens beste tilbud</Text>
          <Text>Se alle -&gt;</Text>
          <View>
            <Text>Varenavn</Text>
            <Text>Avslag: 20%</Text>
            <Text>Pris: 132</Text>
          </View>
        </View>

        <Text>Starten av Handla og hjemmesiden</Text>
        <StatusBar style="auto" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    padding: 20,
  },
  mainView: {
    marginTop: 25,
  },
});

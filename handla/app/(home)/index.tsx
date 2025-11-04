import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import SearchBar from "../../components/lists/SearchBar";
import Dashboard from "../../components/Dashboard";
import OfferCard from "../../components/OfferCard";
import OfferView from "../../components/OfferView";
import HorizontalScrollComponent from "../../components/HorizontalScrollComponent";
import { Link } from "expo-router";

const dummyData = {
  offers: [
    {
      name: "Offer 1",
    },
    {
      name: "Offer 2",
    },
    {
      name: "Offer 3",
    },
    {
      name: "Offer 4",
    },
    {
      name: "Offer 5",
    },
  ],
};

export default function App() {
  return (
    <View style={styles.container}>
      <SearchBar />
      {/* Testlink for å utvikle komponenter */}
      <Link href={"productListScreen"}>ProduktListScreen</Link>
      {/* 
      --------------TODO--------------
      - Lage tilbud komponent
      --------------------------------
       */}

      <View style={styles.mainView}>
        <Dashboard />
        <OfferView>
          <HorizontalScrollComponent offers={dummyData.offers} />
          <HorizontalScrollComponent offers={dummyData.offers} />
        </OfferView>


        {/* <StatusBar style="auto" /> */}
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
  cardContainer: {
    overflow: "hidden",
    maxWidth: "100%",
    maxHeight: 100,
  },
});

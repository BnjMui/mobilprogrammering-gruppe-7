import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function OfferCard({name}: {name: string}) {
  return (
    <View style={styles.offerCard}>
      <Link href={"#"} >{name}</Link>
      <Text>Avslag: 20%</Text>
      <Text>Pris: 132</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  offerCard: {
    padding: 15,
    borderStyle: "solid",
    borderColor: "black",
    borderWidth: 1,
    borderRadius: 16,
    minHeight: 100,
    marginRight: 5,
  },
});

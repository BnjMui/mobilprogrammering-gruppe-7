import { ScrollView, StyleSheet, Text, View } from "react-native";
import OfferCard from "./OfferCard";

type HorizontalScrollComponentProps = {
  name: string;
};

export default function HorizontalScrollComponent({
  offers,
}: {
  offers: HorizontalScrollComponentProps[];
}) {
  return (
    <View style={styles.offerContainer}>
      <Text>Se alle -&gt;</Text>
      <ScrollView style={styles.horizontalScrollCardCointainer} horizontal={true}>
        {offers.map((offer, index) => (
          <OfferCard key={index} name={offer.name} />
        ))}
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  horizontalScrollCardCointainer: {
    overflow: "hidden",
    maxWidth: "100%",
    maxHeight: 100,
  },
  offerContainer: {
    marginBottom: 10
  }
});

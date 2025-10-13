import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";
import { ProductData } from "../app/productListScreen";

type ProductCardProps = Pick<
  ProductData,
  "name" | "current_price" | "image" | "brand"
>;

export default function ProductCard(props: ProductCardProps) {
  const { image, name, brand, current_price } = props;
  return (
    <View style={styles.productCardContainer}>
      <View style={styles.imageContainer}>
        <Image
          source={
            image ?? "https://bilder.ngdata.no/7044618874687/kmh/large.jpg"
          }
          style={styles.image}
          contentFit="contain"
        />
      </View>

      <Text style={styles.titleText}>{name}</Text>
      <Text>{brand}</Text>
      <View>
        {current_price ? (
          <View style={styles.priceView}>
            <Text>{current_price},-</Text>
          </View>
        ) : (
          <Text>Ingen prisdata tilgjengelig</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  productCardContainer: {
    padding: 10,
    borderRadius: 16,
    backgroundColor: "lightgray",
    width: "47%",
  },
  imageContainer: {
    backgroundColor: "white",
  },
  image: {
    aspectRatio: 10 / 7,
    width: "100%",
    height: "auto",
  },
  titleText: {
    fontWeight: "bold",
  },
  brandText: {},
  priceView: {},
});

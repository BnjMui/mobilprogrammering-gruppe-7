import { StyleSheet, Text, View } from "react-native";
import SearchBar from "../components/SearchBar";
import ProductCard from "../components/ProductCard";

export type ProductData = {
        imgSource?: string;
    title: string;
    brand: string;
    prices?: {
        storeName: string;
        price: number;
    }[];
}

const productDummyData: ProductData[] = [
    {
        title: "Vaniljekrem",
        brand: "Piano AS",
        prices: [
            {
                storeName: "Meny",
                price: 50
            },
            {
                storeName: "Rema 1000",
                price: 35
            }
        ]
    },
    {
        title: "Brød",
        brand: "Bakern",
        prices: [
            {
                storeName: "Coop extra",
                price: 40
            }
        ]
    },
    {
        title: "Pølser",
        brand: "Gilde",
        prices: []
    }
]

export default function ProductListScreen() {
    return (
        <View style={styles.container}>
            <SearchBar />
            <Text style={styles.header}>Produkter</Text>
            <View style={styles.productList}>
                {productDummyData?.map((product, index) => (
                    <ProductCard key={index} title={product.title} brand={product.brand} prices={product.prices || []}/>
                ))}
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
  header: {
    fontSize: 25,
    fontWeight: "bold",
    alignSelf: "flex-start"
  },
  productList: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 15

  }
})
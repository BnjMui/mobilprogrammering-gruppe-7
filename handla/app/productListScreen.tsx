import { Button, ScrollView, StyleSheet, Text, View } from "react-native";
import SearchBar from "../components/SearchBar";
import ProductCard from "../components/ProductCard";
import { useEffect, useState } from "react";
import { ProductResource } from "../types/openAPI-types/kassalapp.types";
import { getProducts } from "../services/API/kassalapp-api";

export type ProductData = ProductResource;

export default function ProductListScreen() {
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [products, setProducts] = useState<ProductResource[]>([]);

  useEffect(() => {
    const getData = async () => {
      const fetchProducts = await getProducts(pageNumber);

      setProducts(await fetchProducts);
    };
    getData();
  }, []);

  return (
    <View style={styles.container}>
      <SearchBar />
      <Text style={styles.header}>Produkter</Text>
      {/* TODO
                - Implementere paginering
                - Implementere søk
                - Implementere sortering
                - Implementere filter? 
            */}
      <ScrollView contentContainerStyle={styles.productList}>
        {products?.length > 0 ? (
          products?.map((product, index) => (
            <ProductCard
              key={index}
              image={product.image}
              name={product.name}
              brand={product.brand}
              current_price={product.current_price}
            />
          ))
        ) : (
          <Text>Feil ved lasting av produkter</Text>
        )}
        {products?.length > 0 && (
          <View>
            <Button title="Forrige" />
            <Text>1</Text>
            <Button title="Neste" />
          </View>
        )}
      </ScrollView>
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
    alignSelf: "flex-start",
  },
  productList: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 15,
  },
});

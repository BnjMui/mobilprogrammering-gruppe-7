import { Button, ScrollView, StyleSheet, Text, View } from "react-native";
import SearchBar from "../components/lists/SearchBar";
import ProductCard from "../components/ProductCard";
import { useEffect, useMemo, useState } from "react";
import { ProductResource } from "../types/openAPI-types/kassalapp.types";
import { getProducts } from "../services/API/kassalapp-api";

export type ProductData = ProductResource;

export default function ProductListScreen() {
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [products, setProducts] = useState<ProductResource[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");

  useEffect(() => {
    const getData = async () => {
      try {
        const fetched = await getProducts(pageNumber);
        setProducts(fetched);
      } catch (e) {
        console.error("Klarte ikke hente produktene", e);
        setProducts([]);
      }
    };
    getData();
  }, [pageNumber]);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchTerm.trim().toLowerCase()), 300);
    return () => clearTimeout(t);
  }, [searchTerm]);

  const filteredProducts = useMemo(() => {
    if (!debouncedSearch) return products;
    return products.filter((p) => {
      const name = (p.name || "").toLowerCase();
      const brand = (p.brand || "").toLowerCase();
      return name.includes(debouncedSearch) || brand.includes(debouncedSearch);
    });
  }, [products, debouncedSearch]);

  return (
    <View style={styles.container}>
  <SearchBar value={searchTerm} onChangeText={setSearchTerm} placeholder="Søk produkter" />
      <Text style={styles.header}>Produkter</Text>
      <ScrollView contentContainerStyle={styles.productList}>
        {filteredProducts?.length > 0 ? (
          filteredProducts.map((product, index) => (
            <ProductCard
              key={index}
              image={product.image}
              name={product.name}
              brand={product.brand}
              current_price={product.current_price}
            />
          ))
        ) : (
          <Text>Feil ved lasting av produkter eller ingen treff</Text>
        )}
        {filteredProducts?.length > 0 && (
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

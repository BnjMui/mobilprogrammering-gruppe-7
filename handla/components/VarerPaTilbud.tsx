import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import ProductCard from "./ProductCard";
import { ProductResource } from "../types/openAPI-types/kassalapp.types";
import { getProducts } from "../services/API/kassalapp-api";

const MAX_PRODUCTS = 4;

export default function VarerPaTilbud() {
  const [products, setProducts] = useState<ProductResource[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorText, setErrorText] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setErrorText("");
      try {
        const fetched = await getProducts(1);
        setProducts(fetched.slice(0, MAX_PRODUCTS));
      } catch (error) {
        console.warn("Kunne ikke hente tilbudsvarer:", error);
        setProducts([]);
        setErrorText("Kunne ikke hente produkter akkurat nå.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts().catch((error) =>
      console.warn("Feil ved henting av tilbudsvarer:", error)
    );
  }, []);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.heading}>Denne ukens tilbud</Text>
      {loading ? (
        <View style={styles.loadingRow}>
          <ActivityIndicator size="small" />
          <Text style={styles.meta}>Henter produkter…</Text>
        </View>
      ) : null}
      {errorText ? <Text style={styles.error}>{errorText}</Text> : null}
      <View style={styles.grid}>
        {products.length === 0 && !loading ? (
          <Text style={styles.meta}>
            Ingen produkter tilgjengelig akkurat nå.
          </Text>
        ) : (
          products.map((product, index) => (
            <ProductCard
              key={
                product.id ?? product.ean ?? `${product.name}-${index}`
              }
              image={product.image}
              name={product.name}
              brand={product.brand}
              current_price={product.current_price}
            />
          ))
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    marginTop: 24,
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
  },
  loadingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  meta: {
    color: "#666",
  },
  error: {
    color: "#b00020",
    marginBottom: 12,
  },
});

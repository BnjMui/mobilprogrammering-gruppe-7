import React, { useEffect, useMemo, useState } from "react";
import { Alert, Keyboard, StyleSheet, Text, TextInput, TouchableOpacity, View, ScrollView} from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Shoppinglist } from "../../types/typesForLists";
import {
  generateId,
  loadShoppingLists,
  saveShoppingLists,
} from "./storage";
import SearchBar from "./SearchBar";
import { ProductResource } from "../../types/openAPI-types/kassalapp.types";
import { getProducts } from "../../services/API/kassalapp-api";

type CreateNewShoppingListProps = {
  setShoppinglists: () => void;
}

type PlaceholderProductType = {
  title: string;
  amount: string;
}

type ProductDraft = PlaceholderProductType & { id: string };

export default function CreateShoppingList(props: CreateNewShoppingListProps) {
  const { setShoppinglists: _setShoppinglists } = props;
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [shoppingListTitle, setShoppingListTitle] = useState("");
  const [shoppingListProducts, setShoppingListProducts] = useState<ProductDraft[]>([]);
  const [currentProduct, setCurrentProduct] = useState<PlaceholderProductType>({
    title: "",
    amount: "",
  });
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [productSuggestions, setProductSuggestions] = useState<ProductResource[]>([]);
  const [showProductFields, setShowProductFields] = useState<boolean>(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);

  const handleChange = (field: keyof PlaceholderProductType, value: string)=> {
    setCurrentProduct((prev) => ({
      ...prev,
      [field]: value,
    })
    )
  }

  const clearProductFields = () => {
    setCurrentProduct({
      title: "",
      amount: "",
    });
    setEditingProductId(null);
  };

  // Load a small set of products (first page) to use as suggestions for the SearchBar
  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const fetched = await getProducts(1);
        if (mounted) setProductSuggestions(fetched || []);
      } catch (e) {
        console.warn("Could not load product suggestions", e);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, []);

  // debounce the search input so we don't filter on every keystroke
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchTerm.trim().toLowerCase()), 300);
    return () => clearTimeout(t);
  }, [searchTerm]);

  const filteredSuggestions = useMemo(() => {
    if (!debouncedSearch) return [];
    return productSuggestions.filter((p) => {
      const name = (p.name || "").toLowerCase();
      const brand = (p.brand || "").toLowerCase();
      return name.includes(debouncedSearch) || brand.includes(debouncedSearch);
    });
  }, [productSuggestions, debouncedSearch]);

  const onAddProduct = () => {
    const title = currentProduct.title.trim();
    const amount = currentProduct.amount.trim();

    if (!title) {
      Alert.alert("Manglende navn", "Gi produktet et navn.");
      return;
    }

    if (!amount) {
      Alert.alert("Manglende antall", "Skriv inn et antall for produktet.");
      return;
    }

    const quantity = Number(amount);
    if (Number.isNaN(quantity) || quantity <= 0) {
      Alert.alert("Ugyldig antall", "Antallet må være et positivt tall.");
      return;
    }

    if (editingProductId) {
      setShoppingListProducts((prev) =>
        prev.map((product) =>
          product.id === editingProductId
            ? { ...product, title, amount }
            : product
        )
      );
    } else {
      setShoppingListProducts((prev) => [
        ...prev,
        {
          id: `draft-${Date.now()}-${Math.random().toString(16).slice(2)}`,
          title,
          amount,
        },
      ]);
    }

    clearProductFields();
    setShowProductFields(false);
    Keyboard.dismiss();
  };

  const onDeleteProduct = (id: string) => {
    setShoppingListProducts((prev) => prev.filter((product) => product.id !== id));
  };

  const onEditProduct = (id: string) => {
    const product = shoppingListProducts.find((item) => item.id === id);
    if (!product) return;
    setEditingProductId(id);
    setCurrentProduct({ title: product.title, amount: product.amount });
    setShowProductFields(true);
  };

  const onSubmit = async () => {
    const title = shoppingListTitle.trim();
    if (!title) {
      Alert.alert("Manglende tittel", "Gi handlelisten et navn.");
      return;
    }

    if (shoppingListProducts.length === 0) {
      Alert.alert(
        "Ingen produkter",
        "Legg til minst ett produkt før du oppretter handlelisten."
      );
      return;
    }

    const products = shoppingListProducts.map((product) => ({
      id: generateId("product"),
      name: product.title.trim(),
      quantity: Number(product.amount),
      onList: true,
    }));

    const newList: Shoppinglist & { createdAt: number } = {
      id: generateId("list"),
      name: title,
      products,
      createdAt: Date.now(),
    };

    try {
      const existing = await loadShoppingLists();
      const next = [newList, ...existing];
      await saveShoppingLists(next);
      router.back();
    } catch (error) {
      console.warn("Kunne ikke lagre handlelisten:", error);
      Alert.alert(
        "Lagring mislyktes",
        "Noe gikk galt under lagring av handlelisten. Prøv igjen."
      );
    }
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: -45 + insets.top,
          paddingBottom: 32 + insets.bottom,
          paddingLeft: 16 + insets.left,
          paddingRight: 16 + insets.right,
        },
      ]}
      keyboardShouldPersistTaps="always"
      keyboardDismissMode="interactive"
      showsVerticalScrollIndicator={false}
      contentInsetAdjustmentBehavior="automatic"
    >
      <TouchableOpacity
        style={styles.headerButton}
        activeOpacity={0.8}
        onPress={() => router.back()}
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
      >
        <Ionicons name="chevron-back" size={20} color="#1a1a1a" />
        <Text style={styles.headerButtonText}>Tilbake</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Ny handleliste</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Tittel</Text>
        <TextInput
          placeholder="Handleliste 1…"
          value={shoppingListTitle}
          onChangeText={setShoppingListTitle}
          style={styles.input}
        />
      </View>

      <TouchableOpacity
        style={styles.createButton}
        activeOpacity={0.9}
        onPress={() => {
          clearProductFields();
          setShowProductFields(true);
        }}
      >
        <Text style={styles.createButtonText}>Legg til nytt produkt</Text>
      </TouchableOpacity>

      {shoppingListProducts.length > 0 ? (
        <View style={styles.productsList}>
          <Text style={styles.sectionTitle}>Produkter</Text>
          {shoppingListProducts.map((product) => (
            <View key={product.id} style={styles.productRow}>
              <TouchableOpacity
                style={styles.productInfo}
                activeOpacity={0.8}
                onPress={() => onEditProduct(product.id)}
              >
                <Text style={styles.productName}>{product.title}</Text>
                <Text style={styles.productMeta}>
                  Antall: {product.amount}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.productRemoveBtn}
                activeOpacity={0.8}
                onPress={() => onDeleteProduct(product.id)}
              >
                <Text style={styles.productRemoveText}>Fjern</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      ) : null}

      {showProductFields ? (
        <View style={styles.productCard}>
          <Text style={styles.sectionTitle}>
            {editingProductId ? "Rediger produkt" : "Nytt produkt"}
          </Text>

          <Text style={styles.label}>Produktnavn</Text>
          <SearchBar value={searchTerm} onChangeText={setSearchTerm} placeholder="Søk produkter" />
          {filteredSuggestions.length > 0 && (
            <View style={styles.input}>
              {filteredSuggestions.slice(0, 6).map((s) => (
                <TouchableOpacity
                  key={s.id}
                  style={styles.input}
                  activeOpacity={0.8}
                  onPress={() => {
                    handleChange("title", s.name || "");
                    setSearchTerm(s.name || "");
                    setShowProductFields(true);
                  }}
                >
                  <Text style={styles.suggestionText}>{s.name}{s.brand ? ` — ${s.brand}` : ""}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
          <Text style={styles.label}>Antall</Text>
          <TextInput
            placeholder="1"
            keyboardType="numeric"
            value={currentProduct.amount}
            onChangeText={(value) => handleChange("amount", value)}
            style={styles.input}
          />

          <TouchableOpacity
            onPress={onAddProduct}
            style={styles.primaryBtn}
            activeOpacity={0.9}
          >
            <Text style={styles.primaryBtnText}>Fullfør</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              clearProductFields();
              setShowProductFields(false);
            }}
            style={styles.secondaryBtn}
            activeOpacity={0.9}
          >
            <Text style={styles.secondaryBtnText}>Avbryt</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      <TouchableOpacity
        onPress={onSubmit}
        style={styles.submitBtn}
        activeOpacity={0.9}
      >
        <Text style={styles.submitBtnText}>Opprett handleliste</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  content: {
    gap: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#e5e5e5",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#fff",
  },
  createButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 24,
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  productsList: {
    borderWidth: 1,
    borderColor: "#e5e5e5",
    borderRadius: 16,
    backgroundColor: "#fff",
    padding: 16,
    gap: 12,
  },
  productRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: "600",
  },
  productMeta: {
    marginTop: 2,
    color: "#666",
  },
  productRemoveBtn: {
    marginLeft: 16,
    borderWidth: 1,
    borderColor: "#ffd9d9",
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#fff5f5",
  },
  productRemoveText: {
    color: "#b00020",
    fontWeight: "700",
  },
  productCard: {
    marginTop: 24,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#e5e5e5",
    borderRadius: 16,
    padding: 16,
    backgroundColor: "#fff",
    gap: 12,
  },
  primaryBtn: {
    backgroundColor: "#e6f0fa",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 4,
  },
  primaryBtnText: {
    fontWeight: "700",
  },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: "#e5e5e5",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
  },
  secondaryBtnText: {
    fontWeight: "600",
  },
  submitBtn: {
    marginTop: 16,
    backgroundColor: "#1f2933",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  submitBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  headerButton: {
    alignSelf: "flex-start",
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  headerButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
    marginLeft: 4,
  },
  suggestionList: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e5e5e5",
    borderRadius: 8,
    maxHeight: 180,
    marginTop: 8,
    paddingVertical: 4,
  },
  suggestionItem: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  suggestionText: {
    color: "#111",
  },
});

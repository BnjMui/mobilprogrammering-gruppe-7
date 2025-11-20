import Ionicons from "@expo/vector-icons/Ionicons";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { Alert, Keyboard, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useCallback, useEffect, useMemo, useState } from "react";
import SearchBar from "../components/lists/SearchBar";
import { ProductResource } from "../types/openAPI-types/kassalapp.types";
import { getProducts } from "../services/API/kassalapp-api";

import { useSupabaseUser } from "../hooks/useSupabaseUser";
import { supabase } from "../services/auth/supabaseClient";
type Item = {
  id: string;
  name: string;
  quantity: number;
  onList: boolean;
};

export default function ShoppingListDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const userId = useSupabaseUser();

  const [listName, setListName] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorText, setErrorText] = useState("");

  const [productName, setProductName] = useState("");
  const [productQuantity, setProductQuantity] = useState("1");
  const [saving, setSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [suggestions, setSuggestions] = useState<ProductResource[]>([]);
  const [suggestionsLoading, setSuggestionsLoading] = useState(false);

  const refreshList = useCallback(async () => {
    if (!id || !userId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setErrorText("");

    const { data: listData, error: listError } = await supabase
      .from("shopping_lists")
      .select("name")
      .eq("id", id)
      .maybeSingle();

    if (listError || !listData) {
      setErrorText(
        listError?.message ?? "Fant ikke handlelisten. Den kan være slettet."
      );
      setListName("");
      setItems([]);
      setLoading(false);
      return;
    }

    setListName(listData.name ?? "Uten navn");

    const { data: itemsData, error: itemsError } = await supabase
      .from("shopping_list_items")
      .select("id, name, quantity, on_list")
      .eq("shopping_list_id", id)
      .order("created_at", { ascending: true });

    if (itemsError) {
      setErrorText(itemsError.message);
      setItems([]);
    } else {
      const mapped =
        itemsData?.map((entry) => ({
          id: entry.id,
          name: entry.name ?? "Uten navn",
          quantity: Number(entry.quantity ?? 1),
          onList: entry.on_list ?? true,
        })) ?? [];
      setItems(mapped);
    }

    setLoading(false);
  }, [id, userId]);

  useFocusEffect(
    useCallback(() => {
      refreshList().catch((err) =>
        console.warn("Kunne ikke hente handleliste:", err)
      );
    }, [refreshList])
  );

  if (!id) {
    return (
      <View style={styles.center}>
        <Text style={styles.centerText}>Handleliste-ID mangler.</Text>
        <TouchableOpacity style={styles.centerBtn} onPress={() => router.back()}>
          <Text style={styles.centerBtnText}>Tilbake</Text>
        </TouchableOpacity>
      </View>
    );
  }

  async function addProduct() {
    if (!userId || !productName.trim() || !productQuantity.trim()) {
      Alert.alert("Mangler data", "Skriv inn navn og antall.");
      return;
    }

    const qty = Number(productQuantity.trim());
    if (Number.isNaN(qty) || qty <= 0) {
      Alert.alert("Ugyldig antall", "Antall må være et positivt tall.");
      return;
    }

    setSaving(true);
    const { error } = await supabase.from("shopping_list_items").insert({
      shopping_list_id: id,
      name: productName.trim(),
      quantity: qty,
      on_list: true,
    });
    setSaving(false);

    if (error) {
      Alert.alert("Kunne ikke lagre produkt", error.message);
      return;
    }

    setProductName("");
    setProductQuantity("1");
    Keyboard.dismiss();
    refreshList();
  }

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchTerm.trim().toLowerCase()), 300);
    return () => clearTimeout(t);
  }, [searchTerm]);

  useEffect(() => {
    let mounted = true;
    if (!debouncedSearch) {
      setSuggestions([]);
      setSuggestionsLoading(false);
      return;
    }

    const fetch = async () => {
      setSuggestionsLoading(true);
      try {
        const results = await getProducts(1, 50);
        if (!mounted) return;
        const q = debouncedSearch;
        const filtered = (results ?? []).filter((p) => {
          const name = (p.name || "").toLowerCase();
          const brand = (p.brand || "").toLowerCase();
          return name.includes(q) || brand.includes(q);
        });
        setSuggestions(filtered);
      } catch (e) {
        console.warn("Failed to fetch suggestions", e);
        if (mounted) setSuggestions([]);
      } finally {
        if (mounted) setSuggestionsLoading(false);
      }
    };

    fetch();

    return () => {
      mounted = false;
    };
  }, [debouncedSearch]);

  async function toggleProduct(item: Item) {
    if (!userId) return;
    const { error } = await supabase
      .from("shopping_list_items")
      .update({ on_list: !item.onList })
      .eq("id", item.id);

    if (error) {
      Alert.alert("Kunne ikke oppdatere produkt", error.message);
      return;
    }

    refreshList();
  }

  async function removeProduct(item: Item) {
    if (!userId) return;
    const { error } = await supabase
      .from("shopping_list_items")
      .delete()
      .eq("id", item.id);

    if (error) {
      Alert.alert("Kunne ikke fjerne produkt", error.message);
      return;
    }

    refreshList();
  }

  function confirmRemoveProduct(item: Item) {
    Alert.alert(
      "Fjern vare",
      `Vil du fjerne «${item.name}» fra listen?`,
      [
        { text: "Avbryt", style: "cancel" },
        { text: "Fjern", style: "destructive", onPress: () => removeProduct(item) },
      ]
    );
  }

  function deleteList() {
    Alert.alert(
      "Slett handleliste",
      "Er du sikker på at du vil slette denne handlelisten?",
      [
        { text: "Avbryt", style: "cancel" },
        {
          text: "Slett",
          style: "destructive",
          onPress: async () => {
            const { error } = await supabase
              .from("shopping_lists")
              .delete()
              .eq("id", id)
              .eq("owner_id", userId ?? "");

            if (error) {
              Alert.alert("Kunne ikke slette", error.message);
              return;
            }

            router.back();
          },
        },
      ]
    );
  }

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        {
          paddingTop: insets.top + 12,
          paddingBottom: insets.bottom + 32,
          paddingLeft: insets.left + 16,
          paddingRight: insets.right + 16,
        },
      ]}
      keyboardShouldPersistTaps="handled"
    >
      <TouchableOpacity
        style={styles.backButton}
        activeOpacity={0.8}
        onPress={() => router.back()}
      >
        <Ionicons name="chevron-back" size={20} color="#1a1a1a" />
        <Text style={styles.backButtonText}>Tilbake</Text>
      </TouchableOpacity>

      <Text style={styles.title}>
        {loading ? "Laster…" : listName || "Uten navn"}
      </Text>

      {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Produkter</Text>
        {items.length === 0 ? (
          <Text style={styles.emptyText}>
            {loading ? "Laster produkter…" : "Ingen produkter enda"}
          </Text>
        ) : (
          items.map((item) => (
            <View key={item.id} style={styles.productRow}>
              <TouchableOpacity
                style={styles.productInfo}
                activeOpacity={0.8}
                onPress={() => toggleProduct(item)}
              >
                <Text
                  style={[
                    styles.productName,
                    !item.onList && styles.productDone,
                  ]}
                >
                  {item.name}
                </Text>
                <Text style={styles.productMeta}>
                  Antall: {item.quantity}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.productRemoveBtn}
                activeOpacity={0.8}
                onPress={() => confirmRemoveProduct(item)}
              >
                <Text style={styles.productRemoveText}>Fjern</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Legg til vare</Text>

        <Text style={styles.label}>Produktnavn</Text>
        <SearchBar value={searchTerm || productName} onChangeText={(text) => { setSearchTerm(text); setProductName(text); }} placeholder="Søk produkter eller skriv navn" />

        {suggestionsLoading ? (
          <Text style={{ marginTop: 8, color: '#666' }}>Laster forslag…</Text>
        ) : suggestions.length > 0 ? (
          <View style={styles.suggestionList}>
            {suggestions.map((p) => (
              <TouchableOpacity
                key={p.id}
                style={styles.suggestionItem}
                activeOpacity={0.8}
                onPress={() => {
                  const name = p.name ?? "";
                  setProductName(name);
                  setSearchTerm("");
                  setSuggestions([]);
                }}
              >
                <Text style={styles.suggestionText}>{p.name}{p.brand ? ` — ${p.brand}` : ''}</Text>
                {p.current_price ? <Text style={styles.suggestionMeta}>{p.current_price} kr</Text> : null}
              </TouchableOpacity>
            ))}
          </View>
        ) : null}

        <Text style={styles.label}>Antall</Text>
        <TextInput
          placeholder="1"
          keyboardType="numeric"
          style={styles.input}
          value={productQuantity}
          onChangeText={setProductQuantity}
        />

        <TouchableOpacity
          onPress={addProduct}
          style={styles.primaryBtn}
          activeOpacity={0.9}
          disabled={saving}
        >
          <Text style={styles.primaryBtnText}>
            {saving ? "Lagrer…" : "Legg til"}
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.deleteButton}
        activeOpacity={0.8}
        onPress={deleteList}
        disabled={loading}
      >
        <Text style={styles.deleteButtonText}>Slett handleliste</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    gap: 16,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  backButtonText: {
    fontSize: 16,
    color: "#1a1a1a",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
  },
  card: {
    borderWidth: 1,
    borderColor: "#e5e5e5",
    borderRadius: 16,
    padding: 16,
    backgroundColor: "#fff",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#e5e5e5",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  productRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  productInfo: {
    flex: 1,
    marginRight: 12,
  },
  productName: {
    fontSize: 16,
    fontWeight: "600",
  },
  productMeta: {
    color: "#666",
  },
  productDone: {
    textDecorationLine: "line-through",
    color: "#999",
  },
  productRemoveBtn: {
    borderWidth: 1,
    borderColor: "#ffd9d9",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  productRemoveText: {
    color: "#b00020",
    fontWeight: "700",
  },
  emptyText: {
    color: "#666",
  },
  primaryBtn: {
    backgroundColor: "#e6f0fa",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
  },
  primaryBtnText: {
    fontWeight: "700",
  },
  deleteButton: {
    borderWidth: 1,
    borderColor: "#ffd9d9",
    backgroundColor: "#fff5f5",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 24,
  },
  deleteButtonText: {
    color: "#b00020",
    fontSize: 16,
    fontWeight: "700",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  centerText: {
    textAlign: "center",
    fontSize: 16,
    color: "#333",
    marginBottom: 16,
  },
  centerBtn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
  },
  centerBtnText: {
    fontSize: 16,
    color: "#1a1a1a",
  },
  errorText: {
    color: "#b00020",
  },
  suggestionList: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#e5e5e5",
    borderRadius: 8,
    backgroundColor: "#fff",
    paddingVertical: 4,
  },
  suggestionItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f5f5f5",
  },
  suggestionText: {
    fontSize: 14,
    fontWeight: "600",
  },
  suggestionMeta: {
    marginTop: 4,
    color: "#666",
    fontSize: 12,
  },
});

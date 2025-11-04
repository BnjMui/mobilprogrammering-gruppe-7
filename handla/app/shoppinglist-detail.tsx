import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import {
  Alert,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useCallback, useState } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import {
  generateId,
  loadShoppingLists,
  saveShoppingLists,
  StoredShoppingList,
} from "../components/lists/storage";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ShoppingListDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [lists, setLists] = useState<StoredShoppingList[]>([]);
  const [list, setList] = useState<StoredShoppingList | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [productName, setProductName] = useState("");
  const [productQuantity, setProductQuantity] = useState("1");

  const load = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const stored = await loadShoppingLists();
      setLists(stored);
      const current = stored.find((entry) => entry.id === id) ?? null;
      setList(current);
    } catch (error) {
      console.warn("Kunne ikke hente handleliste:", error);
      setList(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      load().catch((error) =>
        console.warn("Kunne ikke oppdatere handleliste:", error)
      );
    }, [load])
  );

  const updateList = useCallback(
    async (updater: (current: StoredShoppingList) => StoredShoppingList) => {
      if (!list) return;
      try {
        setSaving(true);
        const updated = updater(list);
        const nextLists = lists.map((entry) =>
          entry.id === updated.id ? updated : entry
        );
        await saveShoppingLists(nextLists);
        setList(updated);
        setLists(nextLists);
      } catch (error) {
        console.warn("Kunne ikke lagre handleliste:", error);
        Alert.alert(
          "Lagring mislyktes",
          "Noe gikk galt under lagring av endringene. Prøv igjen."
        );
      } finally {
        setSaving(false);
      }
    },
    [list, lists]
  );

  const products = list?.products ?? [];

  const addProduct = () => {
    if (!list) return;

    const name = productName.trim();
    const qtyText = productQuantity.trim();

    if (!name) {
      Alert.alert("Manglende navn", "Gi produktet et navn.");
      return;
    }

    if (!qtyText) {
      Alert.alert("Manglende antall", "Skriv inn et antall for produktet.");
      return;
    }

    const qty = Number(qtyText);

    if (Number.isNaN(qty) || qty <= 0) {
      Alert.alert("Ugyldig antall", "Antallet må være et positivt tall.");
      return;
    }

    updateList((current) => ({
      ...current,
      products: [
        ...current.products,
        {
          id: generateId("product"),
          name,
          quantity: qty,
          onList: true,
        },
      ],
    }));

    setProductName("");
    setProductQuantity("1");
    Keyboard.dismiss();
  };

  const removeProduct = (productId: string, productNameLabel: string) => {
    if (!list) return;
    Alert.alert(
      "Fjern vare",
      `Vil du fjerne «${productNameLabel}» fra listen?`,
      [
        { text: "Avbryt", style: "cancel" },
        {
          text: "Fjern",
          style: "destructive",
          onPress: () =>
            updateList((current) => ({
              ...current,
              products: current.products.filter(
                (product) => product.id !== productId
              ),
            })),
        },
      ]
    );
  };

  const toggleProduct = (productId: string) => {
    if (!list) return;
    updateList((current) => ({
      ...current,
      products: current.products.map((product) =>
        product.id === productId
          ? { ...product, onList: !product.onList }
          : product
      ),
    }));
  };

  const deleteList = () => {
    if (!list) return;
    Alert.alert(
      "Slett handleliste",
      `Er du sikker på at du vil slette «${list.name}»?`,
      [
        { text: "Avbryt", style: "cancel" },
        {
          text: "Slett",
          style: "destructive",
          onPress: async () => {
            try {
              const nextLists = lists.filter(
                (entry) => entry.id !== list.id
              );
              await saveShoppingLists(nextLists);
              router.back();
            } catch (error) {
              console.warn("Kunne ikke slette handleliste:", error);
              Alert.alert(
                "Sletting mislyktes",
                "Noe gikk galt under sletting av listen. Prøv igjen."
              );
            }
          },
        },
      ]
    );
  };

  if (!id) {
    return (
      <View style={styles.center}>
        <Text style={styles.centerText}>Handleliste-ID mangler.</Text>
        <TouchableOpacity
          style={styles.centerBtn}
          onPress={() => router.back()}
        >
          <Text style={styles.centerBtnText}>Tilbake</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.centerText}>Laster handleliste…</Text>
      </View>
    );
  }

  if (!list) {
    return (
      <View style={styles.center}>
        <Text style={styles.centerText}>
          Fant ikke handlelisten. Den kan ha blitt slettet.
        </Text>
        <TouchableOpacity
          style={styles.centerBtn}
          onPress={() => router.back()}
        >
          <Text style={styles.centerBtnText}>Tilbake</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        {
          paddingTop: 8 + insets.top,
          paddingBottom: 40 + insets.bottom,
          paddingLeft: 16 + insets.left,
          paddingRight: 16 + insets.right,
        },
      ]}
      keyboardShouldPersistTaps="handled"
    >
      <TouchableOpacity
        style={styles.backButton}
        activeOpacity={0.8}
        onPress={() => router.back()}
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
      >
        <Ionicons name="chevron-back" size={20} color="#1a1a1a" />
        <Text style={styles.backButtonText}>Tilbake</Text>
      </TouchableOpacity>
      <View style={styles.header}>
        <Text style={styles.title}>{list.name}</Text>
        <TouchableOpacity
          onPress={deleteList}
          style={styles.headerDelete}
          activeOpacity={0.8}
        >
          <Ionicons name="trash-outline" size={18} color="#b00020" />
          <Text style={styles.headerDeleteText}>Slett liste</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Legg til vare</Text>
        <Text style={styles.label}>Produktnavn</Text>
        <TextInput
          placeholder="F.eks. Fiskekaker"
          style={styles.input}
          value={productName}
          onChangeText={setProductName}
        />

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
          style={[
            styles.primaryBtn,
            saving && { opacity: 0.7 },
          ]}
          activeOpacity={0.9}
          disabled={saving}
        >
          <Text style={styles.primaryBtnText}>Legg til vare</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Varer i listen</Text>
        {products.length === 0 ? (
          <Text style={styles.emptyText}>
            Ingen varer lagt til enda.
          </Text>
        ) : (
          products.map((product) => (
            <View key={product.id} style={styles.productRow}>
              <TouchableOpacity
                style={styles.productToggle}
                onPress={() => toggleProduct(product.id)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={
                    product.onList
                      ? "checkbox-outline"
                      : "square-outline"
                  }
                  size={20}
                  color={product.onList ? "#1f8b4c" : "#999"}
                />
              </TouchableOpacity>
              <View style={styles.productInfo}>
                <Text
                  style={[
                    styles.productName,
                    !product.onList && styles.productNameDone,
                  ]}
                >
                  {product.name}
                </Text>
                <Text style={styles.productMeta}>
                  Antall: {product.quantity}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.productRemoveBtn}
                onPress={() =>
                  removeProduct(product.id, product.name)
                }
              >
                <Text style={styles.productRemoveText}>Fjern</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 20,
    backgroundColor: "#fff",
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
    marginLeft: 4,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    flex: 1,
  },
  headerDelete: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ffd9d9",
    backgroundColor: "#fff5f5",
    marginLeft: 12,
  },
  headerDeleteText: {
    color: "#b00020",
    fontWeight: "700",
    marginLeft: 6,
  },
  card: {
    borderWidth: 1,
    borderColor: "#e5e5e5",
    borderRadius: 16,
    padding: 16,
    backgroundColor: "#fff",
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#e5e5e5",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#fff",
  },
  primaryBtn: {
    backgroundColor: "#1f2933",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 8,
  },
  primaryBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  emptyText: {
    color: "#666",
    fontStyle: "italic",
  },
  productRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#f0f0f0",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: "#fafafa",
    marginBottom: 10,
  },
  productToggle: {
    paddingRight: 12,
    paddingVertical: 8,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: "600",
  },
  productNameDone: {
    color: "#999",
    textDecorationLine: "line-through",
  },
  productMeta: {
    marginTop: 4,
    color: "#666",
  },
  productRemoveBtn: {
    borderWidth: 1,
    borderColor: "#ffd9d9",
    backgroundColor: "#fff5f5",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginLeft: 12,
  },
  productRemoveText: {
    color: "#b00020",
    fontWeight: "700",
  },
  center: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  centerText: {
    textAlign: "center",
    color: "#333",
    marginBottom: 16,
    fontSize: 16,
  },
  centerBtn: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 18,
  },
  centerBtnText: {
    fontSize: 16,
    fontWeight: "600",
  },
});

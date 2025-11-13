import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useCallback, useState } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useSupabaseUser } from "../hooks/useSupabaseUser";
import { supabase } from "../services/auth/supabaseClient";
import { addRecentListVisit } from "../services/storage/recentLists";

export default function ShoppingListDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const userId = useSupabaseUser();

  const [listName, setListName] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorText, setErrorText] = useState("");

  const loadList = useCallback(async () => {
    if (!id || !userId) {
      setListName("");
      setLoading(false);
      return;
    }

    setLoading(true);
    setErrorText("");

    const { data, error } = await supabase
      .from("shopping_lists")
      .select("name")
      .eq("id", id)
      .eq("owner_id", userId)
      .maybeSingle();

    if (error) {
      setErrorText(error.message);
      setListName("");
    } else if (data) {
      const name = data.name ?? "Uten navn";
      setListName(name);
      await addRecentListVisit({ id, name });
    } else {
      setListName("");
      setErrorText("Fant ikke handlelisten.");
    }

    setLoading(false);
  }, [id, userId]);

  useFocusEffect(
    useCallback(() => {
      loadList().catch((err) =>
        console.warn("Kunne ikke hente handleliste:", err)
      );
    }, [loadList])
  );

  const deleteList = () => {
    if (!id || !userId) {
      return;
    }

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
              .eq("owner_id", userId);

            if (error) {
              Alert.alert("Sletting feilet", error.message);
              return;
            }

            router.back();
          },
        },
      ]
    );
  };

  if (!id) {
    return (
      <View style={styles.center}>
        <Text style={styles.centerText}>Fant ikke ID for handlelisten.</Text>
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
          paddingTop: insets.top + 12,
          paddingBottom: insets.bottom + 32,
          paddingLeft: insets.left + 16,
          paddingRight: insets.right + 16,
        },
      ]}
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

      <Text style={styles.title}>
        {loading ? "Laster…" : listName || "Uten navn"}
      </Text>

      {errorText ? (
        <Text style={styles.errorText}>{errorText}</Text>
      ) : null}

      <View style={styles.card}>
        <Text style={styles.cardText}>
          Produktfunksjonen kommer senere. Foreløpig viser denne siden bare
          navnet på handlelisten.
        </Text>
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
  cardText: {
    fontSize: 16,
    color: "#444",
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
});

import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useSupabaseUser } from "../../hooks/useSupabaseUser";
import { supabase } from "../../services/auth/supabaseClient";

export default function CreateShoppingList() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const userId = useSupabaseUser();

  const [title, setTitle] = useState("");

  async function handleSubmit() {
    const trimmed = title.trim();

    if (!trimmed) {
      Alert.alert("Manglende navn", "Gi handlelisten et navn.");
      return;
    }

    if (!userId) {
      Alert.alert("Ikke innlogget", "Du må være innlogget for å lage en liste.");
      return;
    }

    const { error } = await supabase.from("shopping_lists").insert({
      name: trimmed,
      owner_id: userId,
      group_id: null,
    });

    if (error) {
      Alert.alert("Kunne ikke lagre", error.message);
      return;
    }

    router.back();
  }

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        {
          paddingTop: insets.top + 16,
          paddingBottom: insets.bottom + 32,
          paddingLeft: insets.left + 16,
          paddingRight: insets.right + 16,
        },
      ]}
      keyboardShouldPersistTaps="handled"
    >
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
        activeOpacity={0.8}
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
      >
        <Ionicons name="chevron-back" size={20} color="#1a1a1a" />
        <Text style={styles.backText}>Tilbake</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Ny handleliste</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Navn</Text>
        <TextInput
          style={styles.input}
          placeholder="F.eks. Helgehandel"
          value={title}
          onChangeText={setTitle}
        />

        <TouchableOpacity
          style={styles.primaryBtn}
          activeOpacity={0.9}
          onPress={handleSubmit}
        >
          <Text style={styles.primaryBtnText}>Opprett handleliste</Text>
        </TouchableOpacity>

        <Text style={styles.infoText}>
          Produkter legger du til senere på selve handlelisten.
        </Text>
      </View>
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
  backText: {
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
    gap: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    borderColor: "#e5e5e5",
    borderRadius: 10,
    padding: 12,
  },
  primaryBtn: {
    backgroundColor: "#e6f0fa",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  primaryBtnText: {
    fontSize: 16,
    fontWeight: "700",
  },
  infoText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
});

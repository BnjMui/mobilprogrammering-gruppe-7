import { useState, useMemo, useEffect } from "react";
import { Alert, FlatList, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Group = {
  id: string;
  name: string;
  createdAt: number;
};

const STORAGE_KEY = "handla.groups";

// Hukommelsen til komponenten
export default function GroupsScreen() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(true);

  // Redigering
  const [showEdit, setShowEdit] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  // Laster fra lagring ved oppstart
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed: Group[] = JSON.parse(raw);
          if (Array.isArray(parsed)) setGroups(parsed);
        }
      } catch (e) {
        console.warn("Kunne ikke laste grupper:", e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Lagre når grupper endres
  useEffect(() => {
    if (loading) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(groups)).catch((e) =>
      console.warn("Kunne ikke lagre grupper:", e)
    );
  }, [groups, loading]);

  //Sortering av gruppene
  const sorted = useMemo(
    () => [...groups].sort((a, b) => b.createdAt - a.createdAt),
    [groups]
  );

  // Opprettelse av gruppe
  const createGroup = () => {
    const name = newName.trim();
    if (!name) return;
    const newGroup: Group = {
      id: Math.random().toString(36).slice(2),
      name,
      createdAt: Date.now(),
    };
    setGroups((prev) => [newGroup, ...prev]);
    setNewName("");
    setShowCreate(false);
  };

// Sletting av gruppe
  const deleteGroup = (id: string, name: string) => {
    Alert.alert("Slett gruppe", `Er du sikker på at du vil slette gruppen ${name}? Den vil ikke kunne gjennopprettes.`, [
      { text: "Avbryt", style: "cancel" },
      {
        text: "Slett",
        style: "destructive",
        onPress: () => setGroups((prev) => prev.filter((g) => g.id !== id)),
      },
    ]);
  };

  // Åpne redigering
  const openEdit = (group: Group) => {
    setEditingId(group.id);
    setEditName(group.name);
    setShowEdit(true);
  };

  // Lagre nytt navn
  const saveRename = () => {
    const name = editName.trim();
    if (!name || !editingId) return;
    setGroups((prev) => prev.map((g) => (g.id === editingId ? { ...g, name } : g)));
    setShowEdit(false);
    setEditingId(null);
    setEditName("");
  };

  // Slett fra redigeringsmodal
  const deleteFromEdit = () => {
    if (!editingId) return;
    const g = groups.find((x) => x.id === editingId);
    if (!g) return;
    Alert.alert(
      "Slett gruppe",
      `Er du sikker på at du vil slette «${g.name}»? Dette kan ikke angres.`,
      [
        { text: "Avbryt", style: "cancel" },
        {
          text: "Slett",
          style: "destructive",
          onPress: () => {
            setGroups((prev) => prev.filter((x) => x.id !== editingId));
            setShowEdit(false);
            setEditingId(null);
            setEditName("");
          },
        },
      ]
    );
  };


// Vising av gruppene (UI)
const renderItem = ({ item }: { item: Group }) => (
  <TouchableOpacity activeOpacity={0.8} onPress={() => openEdit(item)} style={styles.card}>
    <Text style={styles.cardTitle}>{item.name}</Text>

    <View style={styles.cardActions}>
      <TouchableOpacity
        style={styles.deleteBtn}
        onPress={() => deleteGroup(item.id, item.name)}
      >
        <Text style={styles.deleteBtnText}>🗑️ Slett</Text>
      </TouchableOpacity>
    </View>
  </TouchableOpacity>
);


// Oppbygging/popup for opprettelse av ny gruppe

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Grupper</Text>

      
      {loading ? (
        <Text style={styles.emptyText}>Laster…</Text>
      ) : (
        <FlatList
          data={sorted}
          keyExtractor={(g) => g.id}
          renderItem={renderItem}
          ListEmptyComponent={
            <Text style={styles.emptyText}>Ingen grupper enda</Text>
          }
          contentContainerStyle={{ paddingBottom: 16 }}
        />
      )}

    <TouchableOpacity
      style={styles.createButton}
      onPress={() => setShowCreate(true)}
    >
      <Text style={styles.createButtonText}>Opprett gruppe</Text>
    </TouchableOpacity>

    <Modal visible={showCreate} transparent animationType="slide">
      <View style={styles.modalWrap}>
        <View style={styles.modalCard}>
          <TextInput 
          value ={newName} 
          onChangeText={setNewName} 
          placeholder="Gruppenavn" 
          style={styles.input}
        />

        <TouchableOpacity onPress={createGroup} style={styles.primaryBtn}>
          <Text style={{ fontWeight: "700" }}>Opprett</Text>
        </TouchableOpacity>


        <TouchableOpacity onPress={() => setShowCreate(false)} style={styles.secondaryBtn}> 
          <Text>Avbryt</Text>

        </TouchableOpacity>

        </View>
      </View>
    </Modal>

          <Modal visible={showEdit} transparent animationType="slide" onRequestClose={() => setShowEdit(false)}>
        <View style={styles.modalWrap}>
          <View style={styles.modalCard}>
            <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 12 }}>Rediger gruppe</Text>

            <TextInput
              value={editName}
              onChangeText={setEditName}
              placeholder="Gruppenavn"
              style={styles.input}
              returnKeyType="done"
              onSubmitEditing={saveRename}
            />

            <TouchableOpacity onPress={saveRename} style={styles.primaryBtn}>
              <Text style={{ fontWeight: "700" }}>Lagre navn</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={deleteFromEdit} style={[styles.secondaryBtn, { borderColor: "#ffd9d9" }]}>
              <Text style={{ color: "#b00020", fontWeight: "700" }}>Slett gruppe</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setShowEdit(false)} style={[styles.secondaryBtn, { marginTop: 8 }]}>
              <Text>Avbryt</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  title: { fontSize: 28, fontWeight: "800", marginBottom: 16 },
  emptyText: { textAlign: "center", color: "#666" },

  card: {
    borderWidth: 1,
    borderColor: "#e5e5e5",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    backgroundColor: "#fff",
  },
  cardTitle: { fontSize: 20, fontWeight: "700", marginBottom: 8 },
  cardActions: { marginTop: 8, flexDirection: "row", justifyContent: "flex-end" },

  deleteBtn: {
    borderWidth: 1,
    borderColor: "#ffd9d9",
    backgroundColor: "#fff5f5",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  deleteBtnText: { color: "#b00020", fontWeight: "700" },

  createButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    paddingVertical: 12,
    marginBottom: 70,
    alignItems: "center",
  },
  createButtonText: { fontSize: 16, fontWeight: "600" },

  modalWrap: { flex: 1, backgroundColor: "rgba(0,0,0,0.2)", justifyContent: "flex-end" },
  modalCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#e5e5e5",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  primaryBtn: {
    backgroundColor: "#e6f0fa",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginBottom: 8,
    alignItems: "center",
  },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: "#e5e5e5",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignItems: "center",
  },
});
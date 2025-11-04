import { useFocusEffect, useRouter } from "expo-router";
import {
  Alert,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useCallback, useMemo, useState } from "react";
import ListCard from "./ListCard";
import {
  loadShoppingLists,
  saveShoppingLists,
  StoredShoppingList,
} from "./storage";

const sortLists = (lists: StoredShoppingList[]) =>
  [...lists].sort(
    (a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0)
  );

export default function ListsScreen() {
  const [lists, setLists] = useState<StoredShoppingList[]>([]);
  const [loading, setLoading] = useState(true);

  const [showEdit, setShowEdit] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const router = useRouter();

  const loadLists = useCallback(async () => {
    setLoading(true);
    try {
      const sanitized = await loadShoppingLists();
      setLists(sanitized);
    } catch (error) {
      console.warn("Kunne ikke laste handlelister:", error);
      setLists([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadLists().catch((error) =>
        console.warn("Kunne ikke lese handlelister:", error)
      );
    }, [loadLists])
  );

  const updateLists = useCallback(
    (updater: (prev: StoredShoppingList[]) => StoredShoppingList[]) => {
      setLists((prev) => {
        const next = updater(prev);
        saveShoppingLists(next).catch((error) =>
          console.warn("Kunne ikke lagre handlelister:", error)
        );
        return next;
      });
    },
    []
  );

  const deleteList = useCallback(
    (list: StoredShoppingList) => {
      Alert.alert(
        "Slett handleliste",
        `Er du sikker på at du vil slette «${list.name}»? Dette kan ikke angres.`,
        [
          { text: "Avbryt", style: "cancel" },
          {
            text: "Slett",
            style: "destructive",
            onPress: () =>
              updateLists((prev) =>
                prev.filter((item) => item.id !== list.id)
              ),
          },
        ]
      );
    },
    [updateLists]
  );

  const openEdit = useCallback(
    (list: StoredShoppingList) => {
      setEditingId(list.id);
      setEditName(list.name);
      setShowEdit(true);
    },
    []
  );

  const closeEdit = () => {
    setShowEdit(false);
    setEditingId(null);
    setEditName("");
  };

  const saveRename = () => {
    const name = editName.trim();
    if (!editingId || !name) {
      return;
    }

    updateLists((prev) =>
      prev.map((list) =>
        list.id === editingId ? { ...list, name } : list
      )
    );

    closeEdit();
  };

  const deleteFromEdit = () => {
    if (!editingId) return;
    const current = lists.find((list) => list.id === editingId);
    if (!current) {
      closeEdit();
      return;
    }

    Alert.alert(
      "Slett handleliste",
      `Er du sikker på at du vil slette «${current.name}»? Dette kan ikke angres.`,
      [
        { text: "Avbryt", style: "cancel" },
        {
          text: "Slett",
          style: "destructive",
          onPress: () => {
            updateLists((prev) =>
              prev.filter((list) => list.id !== editingId)
            );
            closeEdit();
          },
        },
      ]
    );
  };

  const sortedLists = useMemo(() => sortLists(lists), [lists]);

  return (
    <View style={styles.wrapper}>
      <FlatList
        style={styles.list}
        data={sortedLists}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ListCard
            list={item}
            onPress={() =>
              router.push({
                pathname: "/shoppinglist-detail",
                params: { id: item.id },
              })
            }
            onDelete={() => deleteList(item)}
            onRename={() => openEdit(item)}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={[
          styles.listContent,
          sortedLists.length === 0 && styles.emptyListContent,
        ]}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {loading ? "Laster…" : "Ingen handlelister enda"}
          </Text>
        }
        showsVerticalScrollIndicator={false}
      />

      <TouchableOpacity
        style={styles.createButton}
        activeOpacity={0.9}
        onPress={() => router.push("/createShoppingList")}
      >
        <Text style={styles.createButtonText}>Opprett handleliste</Text>
      </TouchableOpacity>

      <Modal
        visible={showEdit}
        transparent
        animationType="slide"
        onRequestClose={closeEdit}
      >
        <View style={styles.modalWrap}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Rediger handleliste</Text>
            <TextInput
              value={editName}
              onChangeText={setEditName}
              placeholder="Handleliste-navn"
              style={styles.input}
              returnKeyType="done"
              onSubmitEditing={saveRename}
            />

            <TouchableOpacity
              onPress={saveRename}
              style={styles.primaryBtn}
              activeOpacity={0.9}
            >
              <Text style={styles.primaryBtnText}>Lagre navn</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={deleteFromEdit}
              style={[styles.secondaryBtn, { borderColor: "#ffd9d9" }]}
              activeOpacity={0.9}
            >
              <Text style={styles.deleteText}>Slett handleliste</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={closeEdit}
              style={[styles.secondaryBtn, { marginTop: 8 }]}
              activeOpacity={0.9}
            >
              <Text>Avbryt</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 16,
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
  separator: {
    height: 16,
  },
  emptyText: {
    textAlign: "center",
    color: "#666",
  },
  createButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 16,
    marginBottom: 70,
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  modalWrap: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.2)",
    justifyContent: "flex-end",
  },
  modalCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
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
    borderRadius: 10,
    marginBottom: 8,
    alignItems: "center",
  },
  primaryBtnText: {
    fontWeight: "700",
  },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: "#e5e5e5",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  deleteText: {
    color: "#b00020",
    fontWeight: "700",
  },
});

import { Alert, FlatList, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useCallback, useMemo, useState } from "react";
import { useFocusEffect, useRouter } from "expo-router";
import ListCard from "./ListCard";
import { Shoppinglist } from "../../types/typesForLists";
import { useSupabaseUser } from "../../hooks/useSupabaseUser";
import { supabase } from "../../services/auth/supabaseClient";

type RemoteShoppingList = Shoppinglist & {
  createdAt: number;
  groupId: string | null;
  productCount: number;
};

const sortLists = (lists: RemoteShoppingList[]) =>
  [...lists].sort(
    (a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0)
  );

export default function ListsScreen() {
  const userId = useSupabaseUser();
  const [lists, setLists] = useState<RemoteShoppingList[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorText, setErrorText] = useState("");

  const [showEdit, setShowEdit] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const router = useRouter();

  const loadLists = useCallback(async () => {
    setLoading(true);
    setErrorText("");

    if (!userId) {
      setLists([]);
      setLoading(false);
      return;
    }

    try {
      // lister jeg eier
      const { data: owned, error: ownedError } = await supabase
        .from("shopping_lists")
        .select("id, name, group_id, created_at, shopping_list_items(count)")
        .eq("owner_id", userId)
        .order("created_at", { ascending: false });

      // finn grupper jeg er medlem av
      const { data: memberGroups, error: memberError } = await supabase
        .from("group_members")
        .select("group_id")
        .eq("user_id", userId);

      const { data: ownedGroupRows, error: ownedGroupsError } = await supabase
        .from("groups")
        .select("id")
        .eq("owner_id", userId);

      if (ownedError || memberError || ownedGroupsError) {
        setErrorText(
          ownedError?.message ??
            memberError?.message ??
            ownedGroupsError?.message ??
            "Kunne ikke hente handlelister."
        );
        setLists([]);
        return;
      }

      const memberGroupIds = memberGroups?.map((g) => g.group_id).filter(Boolean) ?? [];
      const ownerGroupIds = ownedGroupRows?.map((g) => g.id).filter(Boolean) ?? [];
      const groupIds = Array.from(new Set([...memberGroupIds, ...ownerGroupIds]));

      // lister som tilhører grupper jeg er medlem av
      let memberLists: typeof owned = [];
      if (groupIds.length > 0) {
        const { data, error } = await supabase
          .from("shopping_lists")
          .select("id, name, group_id, created_at, shopping_list_items(count)")
          .in("group_id", groupIds);

        if (error) {
          setErrorText(error.message);
          setLists([]);
          return;
        }
        memberLists = data ?? [];
      }

      const combined = [...(owned ?? []), ...memberLists];

      const uniqueMap: Record<string, typeof combined[number]> = {};
      combined.forEach((item) => {
        if (item && !uniqueMap[item.id]) {
          uniqueMap[item.id] = item;
        }
      });

      const mapped = Object.values(uniqueMap).map((item) => ({
        id: item.id,
        name: item.name ?? "Uten navn",
        products: [],
        groupId: item.group_id ?? null,
        createdAt: item.created_at ? new Date(item.created_at).getTime() : Date.now(),
        productCount: item.shopping_list_items?.[0]?.count ?? 0,
      }));

      setLists(mapped);
    } catch (error) {
      console.warn("Kunne ikke hente handlelister:", error);
      setLists([]);
      setErrorText("Kunne ikke hente handlelister.");
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useFocusEffect(
    useCallback(() => {
      loadLists().catch((error) =>
        console.warn("Kunne ikke lese handlelister:", error)
      );
    }, [loadLists])
  );

  const deleteList = useCallback(
    (list: RemoteShoppingList) => {
      Alert.alert(
        "Slett handleliste",
        `Er du sikker på at du vil slette «${list.name}»? Dette kan ikke angres.`,
        [
          { text: "Avbryt", style: "cancel" },
          {
            text: "Slett",
            style: "destructive",
            onPress: async () => {
              if (!userId) return;

              const { error } = await supabase
                .from("shopping_lists")
                .delete()
                .eq("id", list.id)
                .eq("owner_id", userId);

              if (error) {
                setErrorText(error.message);
                return;
              }

              await loadLists();
            },
          },
        ]
      );
    },
    [loadLists, userId]
  );

  const openEdit = useCallback(
    (list: RemoteShoppingList) => {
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

  const saveRename = async () => {
    const name = editName.trim();
    if (!editingId || !name || !userId) {
      return;
    }

    const { error } = await supabase
      .from("shopping_lists")
      .update({ name })
      .eq("id", editingId)
      .eq("owner_id", userId);

    if (error) {
      setErrorText(error.message);
      return;
    }

    closeEdit();
    await loadLists();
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
          onPress: async () => {
            if (!userId) return;

            const { error } = await supabase
              .from("shopping_lists")
              .delete()
              .eq("id", editingId)
              .eq("owner_id", userId);

            if (error) {
              setErrorText(error.message);
              return;
            }

            closeEdit();
            await loadLists();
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
              productCount={item.productCount}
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

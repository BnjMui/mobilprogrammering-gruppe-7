import { useEffect, useState } from "react";
import { Alert, FlatList, Modal, StyleSheet, Text, TextInput, TouchableOpacity,View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSupabaseUser } from "../../hooks/useSupabaseUser";
import { supabase } from "../../services/auth/supabaseClient";

type Group = {
  id: string;
  name: string;
  createdAt: number;
};

export default function GroupsScreen() {
  const userId = useSupabaseUser();
  const [groups, setGroups] = useState<Group[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorText, setErrorText] = useState("");

  const [showEdit, setShowEdit] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [inviteInput, setInviteInput] = useState("");
  const [inviteMessage, setInviteMessage] = useState("");

  async function loadGroups() {
    if (!userId) {
      return;
    }

    setLoading(true);
    setErrorText("");

    const { data: owned, error: ownedError } = await supabase
      .from("groups")
      .select("id, name, created_at")
      .eq("owner_id", userId)
      .order("created_at", { ascending: false });

    const { data: memberships, error: memberError } = await supabase
      .from("group_members")
      .select("group:groups(id, name, created_at)")
      .eq("user_id", userId);

    if (ownedError || memberError) {
      setErrorText(ownedError?.message ?? memberError?.message ?? "Kunne ikke hente grupper.");
      setGroups([]);
      setLoading(false);
      return;
    }

    const memberGroups =
      (memberships
        ?.map((row: any) => row.group)
        .filter(
          (g): g is { id: string; name: string | null; created_at: string | null } =>
            Boolean(g) && typeof g.id === "string"
        ) ?? []);

    const combined = [...(owned ?? []), ...memberGroups];

    const uniqueMap: Record<string, { id: string; name: string | null; created_at: string | null }> = {};
    combined.forEach((g) => {
      if (g && !uniqueMap[g.id]) {
        uniqueMap[g.id] = g;
      }
    });

    const mapped = Object.values(uniqueMap).map((g) => ({
      id: g.id,
      name: g.name ?? "Uten navn",
      createdAt: g.created_at ? new Date(g.created_at).getTime() : Date.now(),
    }));

    setGroups(mapped);
    setLoading(false);
  }

  useEffect(() => {
    loadGroups();
  }, [userId]);

  const createGroup = async () => {
    const name = newName.trim();
    if (!name || !userId) return;

    const { error } = await supabase.from("groups").insert({ name, owner_id: userId });

    if (error) {
      setErrorText(error.message);
      return;
    }

    setNewName("");
    setShowCreate(false);
    await loadGroups();
  };

  const deleteGroup = (id: string, name: string) => {
    Alert.alert("Slett gruppe", `Er du sikker på at du vil slette gruppen ${name}? Den vil ikke kunne gjennopprettes.`, [
      { text: "Avbryt", style: "cancel" },
      {
        text: "Slett",
        style: "destructive",
        onPress: async () => {
          if (!userId) return;

          const { error } = await supabase.from("groups").delete().eq("id", id).eq("owner_id", userId);

          if (error) {
            setErrorText(error.message);
            return;
          }

          await loadGroups();
        },
      },
    ]);
  };

  const openEdit = (group: Group) => {
    setEditingId(group.id);
    setEditName(group.name);
    setShowEdit(true);
    setInviteInput("");
    setInviteMessage("");
  };

  const saveRename = async () => {
    const name = editName.trim();
    if (!name || !editingId || !userId) return;

    const { error } = await supabase
      .from("groups")
      .update({ name })
      .eq("id", editingId)
      .eq("owner_id", userId);

    if (error) {
      setErrorText(error.message);
      return;
    }

    setShowEdit(false);
    setEditingId(null);
    setEditName("");
    await loadGroups();
  };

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
          onPress: async () => {
            if (!editingId || !userId) return;

            const { error } = await supabase
              .from("groups")
              .delete()
              .eq("id", editingId)
              .eq("owner_id", userId);

            if (error) {
              setErrorText(error.message);
              return;
            }

            setShowEdit(false);
            setEditingId(null);
            setEditName("");
            await loadGroups();
          },
        },
      ]
    );
  };

  const inviteMember = async () => {
    const target = inviteInput.trim();
    if (!target || !editingId) {
      setInviteMessage("Skriv inn brukernavn.");
      return;
    }

    try {
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("id")
        .eq("username", target)
        .maybeSingle();

      if (profileError || !profile) {
        setInviteMessage("Fant ikke bruker med det navnet.");
        return;
      }

      if (profile.id === userId) {
        setInviteMessage("Du er allerede eieren av gruppen.");
        return;
      }

      const { error: insertError } = await supabase
        .from("group_members")
        .insert({
          group_id: editingId,
          user_id: profile.id,
        });

      if (insertError) {
        setInviteMessage(insertError.message);
        return;
      }

      setInviteInput("");
      setInviteMessage("Medlem invitert!");
    } catch (error) {
      console.warn("Kunne ikke invitere medlem:", error);
      setInviteMessage("Noe gikk galt. Prøv igjen.");
    }
  };

  const renderItem = ({ item }: { item: Group }) => (
    <TouchableOpacity activeOpacity={0.8} onPress={() => openEdit(item)} style={styles.card}>
      <Text style={styles.cardTitle}>{item.name}</Text>

      <View style={styles.cardActions}>
        <TouchableOpacity style={styles.deleteBtn} onPress={() => deleteGroup(item.id, item.name)}>
          <Text style={styles.deleteBtnText}>🗑️ Slett</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Grupper</Text>

      {errorText ? <Text style={styles.error}>{errorText}</Text> : null}

      {loading ? (
        <Text style={styles.emptyText}>Laster…</Text>
      ) : (
        <FlatList
          data={groups}
          keyExtractor={(g) => g.id}
          renderItem={renderItem}
          ListEmptyComponent={<Text style={styles.emptyText}>Ingen grupper enda</Text>}
          contentContainerStyle={{ paddingBottom: 16 }}
        />
      )}

      <TouchableOpacity style={styles.createButton} onPress={() => setShowCreate(true)}>
        <Text style={styles.createButtonText}>Opprett gruppe</Text>
      </TouchableOpacity>

      <Modal visible={showCreate} transparent animationType="slide">
        <View style={styles.modalWrap}>
          <View style={styles.modalCard}>
            <TextInput value={newName} onChangeText={setNewName} placeholder="Gruppenavn" style={styles.input} />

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

            <View style={styles.inviteSection}>
              <Text style={styles.inviteTitle}>Inviter medlem</Text>
              <TextInput
                value={inviteInput}
                onChangeText={setInviteInput}
                placeholder="Brukernavn fra profilen"
                style={styles.input}
                autoCapitalize="none"
              />
              <TouchableOpacity onPress={inviteMember} style={styles.primaryBtn}>
                <Text style={{ fontWeight: "700" }}>Send invitasjon</Text>
              </TouchableOpacity>
              {inviteMessage ? <Text style={styles.inviteMessage}>{inviteMessage}</Text> : null}
            </View>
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
  error: { textAlign: "center", color: "#b00020", marginBottom: 12 },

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
  inviteSection: {
    marginTop: 16,
  },
  inviteTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  inviteMessage: {
    marginTop: 6,
    textAlign: "center",
    color: "#555",
  },
});

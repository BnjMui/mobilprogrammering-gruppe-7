import { useFocusEffect, useRouter } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useCallback, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import {
  getRecentLists,
  RecentListEntry,
} from "../../services/storage/recentLists";

const formatVisitedAt = (timestamp: number) => {
  const date = new Date(timestamp);
  return date.toLocaleString("nb-NO", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function RecentLists() {
  const router = useRouter();
  const [recentList, setRecentList] = useState<RecentListEntry | null>(null);
  const [loading, setLoading] = useState(true);

  const loadRecents = useCallback(async () => {
    setLoading(true);
    try {
      const lists = await getRecentLists();
      const sorted = [...lists].sort(
        (a, b) => b.visitedAt - a.visitedAt
      );
      setRecentList(sorted[0] ?? null);
    } catch (error) {
      console.warn("Kunne ikke hente nylige handlelister:", error);
      setRecentList(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadRecents().catch((error) =>
        console.warn("Kunne ikke lese nylige handlelister:", error)
      );
    }, [loadRecents])
  );

  const showPlaceholder = !loading && !recentList;

  return (
    <View style={styles.wrapper}>
      <View style={styles.headingRow}>
        <Text style={styles.heading}>Nylige handelister</Text>
      </View>
      {loading ? <Text style={styles.meta}>Laster…</Text> : null}
      <View style={styles.list}>
        {showPlaceholder ? (
          <View style={[styles.card, styles.placeholderCard]}>
            <Text style={styles.meta}>Ingen nylig opprettede handlelister</Text>
          </View>
        ) : recentList ? (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.9}
            onPress={() =>
              router.push({
                pathname: "/shoppinglist-detail",
                params: { id: recentList.id },
              })
            }
          >
            <View>
              <Text style={styles.title} numberOfLines={1}>
                {recentList.name || "Uten navn"}
              </Text>
              <Text style={styles.meta}>
                Åpnet {formatVisitedAt(recentList.visitedAt)}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#1a1a1a" />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    gap: 12,
    marginBottom: 24,
  },
  headingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    marginTop: 8,
  },
  list: {
    gap: 12,
  },
  card: {
    borderWidth: 1,
    borderColor: "#e5e5e5",
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  placeholderCard: {
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
  },
  meta: {
    color: "#666",
  },
});

import AsyncStorage from "@react-native-async-storage/async-storage";

export interface RecentListEntry {
  id: string;
  name: string;
  visitedAt: number;
}

const STORAGE_KEY = "recent-shopping-lists";
const MAX_RECENT = 5;

const parseStoredLists = (raw: string | null): RecentListEntry[] => {
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (item) =>
          typeof item === "object" &&
          item !== null &&
          typeof item.id === "string" &&
          typeof item.name === "string" &&
          typeof item.visitedAt === "number"
      );
    }
    return [];
  } catch (error) {
    console.warn("Kunne ikke tolke lagrede handlelister:", error);
    return [];
  }
};

export const getRecentLists = async (): Promise<RecentListEntry[]> => {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  return parseStoredLists(raw);
};

export const addRecentListVisit = async ({
  id,
  name,
}: {
  id: string;
  name: string;
}) => {
  const existing = await getRecentLists();
  const filtered = existing.filter((item) => item.id !== id);
  const next: RecentListEntry[] = [
    { id, name: name || "Uten navn", visitedAt: Date.now() },
    ...filtered,
  ].slice(0, MAX_RECENT);

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
};

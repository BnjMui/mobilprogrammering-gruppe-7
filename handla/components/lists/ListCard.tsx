import {
  GestureResponderEvent,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Shoppinglist } from "../../types/typesForLists";

interface ListCardProps {
  list: Shoppinglist;
  productCount?: number;
  onPress?: () => void;
  onDelete?: () => void;
  onRename?: () => void;
}

const ListCard: React.FC<ListCardProps> = ({
  list,
  productCount,
  onPress,
  onDelete,
  onRename,
}) => {
  const handleDelete = (event: GestureResponderEvent) => {
    event.stopPropagation();
    onDelete?.();
  };
  const handleRename = (event: GestureResponderEvent) => {
    event.stopPropagation();
    onRename?.();
  };

  const hasActions = Boolean(onRename || onDelete);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View>
        <Text style={styles.title}>{list.name}</Text>
        <Text style={styles.meta}>
          {productCount ?? list.products.length} produkter
        </Text>
      </View>

      {hasActions ? (
        <View style={styles.actions}>
          {onRename ? (
            <TouchableOpacity
              style={styles.renameBtn}
              onPress={handleRename}
              activeOpacity={0.8}
            >
              <Text style={styles.renameBtnText}>Rediger</Text>
            </TouchableOpacity>
          ) : null}
          {onDelete ? (
            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={handleDelete}
              activeOpacity={0.8}
            >
              <Text style={styles.deleteBtnText}>🗑️ Slett</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      ) : null}
    </Pressable>
  );
};

export default ListCard;

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: "#e5e5e5",
    borderRadius: 16,
    padding: 16,
    backgroundColor: "#fff",
  },
  cardPressed: {
    opacity: 0.95,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 8,
  },
  meta: {
    color: "#666",
  },
  actions: {
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
  },
  renameBtn: {
    borderWidth: 1,
    borderColor: "#e5e5e5",
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  renameBtnText: {
    color: "#1a1a1a",
    fontWeight: "700",
  },
  deleteBtn: {
    borderWidth: 1,
    borderColor: "#ffd9d9",
    backgroundColor: "#fff5f5",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  deleteBtnText: {
    color: "#b00020",
    fontWeight: "700",
  },
});

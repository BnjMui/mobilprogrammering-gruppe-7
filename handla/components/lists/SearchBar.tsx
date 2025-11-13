import { Ionicons } from "@expo/vector-icons";
import {
  Pressable,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface SearchBarProps {
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  onPress?: () => void;
}

export default function SearchBar({
  value,
  onChangeText,
  placeholder = "Search",
  onPress,
}: SearchBarProps) {
  const Container = onPress ? TouchableOpacity : View;

  return (
    <Container
      style={styles.searchBar}
      activeOpacity={onPress ? 0.8 : undefined}
      onPress={onPress}
    >
      <Pressable onPress={onPress} disabled={!onPress}>
        <Ionicons name="search-outline" size={25} />
      </Pressable>
      <TextInput
        style={styles.searchBarText}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        returnKeyType="search"
        editable={!onPress}
        pointerEvents={onPress ? "none" : "auto"}
      />
    </Container>
  );
}

const styles = StyleSheet.create({
  searchBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e5e5e5",
    gap: 12,
  },
  searchBarText: {
    flex: 1,
  },
});

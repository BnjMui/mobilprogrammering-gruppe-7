import { Button, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";

export const options = {
  title: "Testside",
};

export default function ShoppingListsTestScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>enkel testside</Text>
      <Text style={styles.subtitle}>
        Bruk tilbakeknapp eller knapp under for å gå tilbake.
      </Text>
      <Button title="Tilbake til lister" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
  },
});

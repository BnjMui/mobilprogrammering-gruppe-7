import { ReactNode } from "react";
import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type AuthScreenProps = {
  overskrift: string;
  undertekst?: string;
  children: ReactNode;
  brandLabel?: string;
};

export default function HandlaAuthLayout({
  overskrift: title,
  undertekst: subtitle,
  children,
  brandLabel = "HANDLA",
}: AuthScreenProps) {
  return (
    <SafeAreaView style={styles.container1}>
      <View style={styles.container2}>
        <Text style={styles.brand}>{brandLabel}</Text>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container1: {
    flex: 1,
    backgroundColor: "#ffffffff",
  },
  container2: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 4,
    paddingBottom: 24,
  },
  brand: {
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 2,
    color: "#50a0eaff",
    marginBottom: 16,
    textTransform: "uppercase",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#000000ff",
    marginBottom: 24,
  },
});

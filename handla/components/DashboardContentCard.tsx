import { StyleSheet, Text, View } from "react-native";

type DashboardContentCardProps = {
  label: string;
  amount: string;
  subtext?: string;
  accentColor?: string;
};

export default function DashboardContentCard({
  label,
  amount,
  subtext,
  accentColor = "#2563eb",
}: DashboardContentCardProps) {
  return (
    <View style={[styles.card, { borderColor: accentColor }]}>
      <Text style={[styles.label, { color: accentColor }]}>{label}</Text>
      <Text style={styles.amount}>{amount}</Text>
      {subtext ? <Text style={styles.subtext}>{subtext}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1.5,
    backgroundColor: "#fff",
    minHeight: 120,
    justifyContent: "center",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  amount: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1a1a1a",
  },
  subtext: {
    marginTop: 6,
    color: "#666",
  },
});

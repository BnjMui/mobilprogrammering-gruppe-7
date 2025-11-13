import { StyleSheet, View } from "react-native";
import DashboardContentCard from "./DashboardContentCard";

const DASHBOARD_DATA = [
  {
    label: "Penger brukt",
    amount: "1 280 kr",
    subtext: "Denne måneden",
    accentColor: "#ef4444",
  },
  {
    label: "Penger spart",
    amount: "320 kr",
    subtext: "Siste uke",
    accentColor: "#10b981",
  },
];

export default function Dashboard() {
  return (
    <View style={styles.wrapper}>
      {DASHBOARD_DATA.map((item) => (
        <DashboardContentCard
          key={item.label}
          label={item.label}
          amount={item.amount}
          subtext={item.subtext}
          accentColor={item.accentColor}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 12,
    marginBottom: 20,
  },
});

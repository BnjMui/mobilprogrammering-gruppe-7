import { StyleSheet, View } from "react-native";
import DashboardContentCard from "./DashboardContentCard";

export default function Dashboard() {
  return (
    <View style={styles.DashboardView}>
      <DashboardContentCard text="Økonomi" />
      <DashboardContentCard text="Listen er snart ferdig" />
      <DashboardContentCard text="Feature" />
    </View>
  );
}

const styles = StyleSheet.create({
  DashboardView: {
    flexWrap: "wrap",
    width: "100%",
    flexDirection: "row",
    gap: 10,
    marginBottom: 20
  },
});

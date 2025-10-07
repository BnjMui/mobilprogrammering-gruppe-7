import { StyleSheet, Text, View } from "react-native";

type DashboardProps = {
  text: string;
}

export default function DashboardContentCard(props: DashboardProps) {
  const {text} = props;
  return (
    <View style={styles.contentCard}>
      <Text>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contentCard: {
    flex: 2,
    padding: 15,
    borderStyle: "solid",
    borderColor: "black",
    borderWidth: 1,
    borderRadius: 16,
    minHeight: 100,
    minWidth: "35%",
  },
});

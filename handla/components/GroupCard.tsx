

import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Image } from "expo-image";

export default function GroupCard({ title, members }: { title: string; members: { name: string; avatar: any }[] }) {
  return (
    <View style={styles.groupCard}>
      <Text style={styles.groupTitle}>{title}</Text>
      <View style={styles.memberRow}>
        {members.map((m, i) => (
          <View key={i} style={styles.memberBox}>
            <Image source={m.avatar} style={styles.avatar} />
            <Text style={styles.memberName}>{m.name}</Text>
          </View>
        ))}
        <TouchableOpacity style={styles.addMember}>
          <Text style={styles.addText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  groupCard: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
  },
  groupTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
  memberRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  memberBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 25,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 8,
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: 5,
  },
  memberName: {
    fontSize: 14,
  },
  addMember: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 25,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  addText: {
    fontSize: 16,
  },
});
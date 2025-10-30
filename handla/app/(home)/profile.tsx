import { Image } from "expo-image";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";
import { useProfileData } from "../../hooks/useProfileData";
import { useRouter } from "expo-router";
import { supabase } from "../../services/auth/supabaseClient";

export default function ProfileScreen() {
  const username = useProfileData();
  const router = useRouter();

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/(auth)/login");
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>Min profil</Text>

        <View style={styles.profileInfo}>
          <Image
            source={require("../../assets/Profilbilde.jpeg")}
            style={styles.avatar}
          />
          <Text style={styles.username}>{username}</Text>
        </View>

        <View style={styles.section}>
        
          <View style={styles.moneyOverview}>
            <View style={styles.moneyBox}>
              <Text style={styles.moneyLabel}>Penger brukt</Text>
              <Text style={styles.moneyValue}>25 400 kr</Text>
            </View>
            <View style={styles.moneyBox}>
              <Text style={styles.moneyLabel}>Penger spart</Text>
              <Text style={styles.moneyValue}>3 300 kr</Text>
              
            </View>
          </View>
          <Text style={styles.sectionTitle}>Innstillinger</Text>
          <TouchableOpacity style={styles.button}>
            <Text>Endre Brukernavn</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button}>
            <Text>Endre Email</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button}>
            <Text>Endre Passord</Text>
          </TouchableOpacity>

          <Link href="/(auth)/login" asChild>
            <TouchableOpacity style={styles.authButton}>
              <Text style={styles.authButtonText}>Gå til auth-sidene (midlertidig)</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logg ut</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  profileInfo: {
    alignItems: "center",
    marginBottom: 30,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  username: {
    fontSize: 20,
    fontWeight: "600",
  },
  section: {
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  button: {
    padding: 15,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    marginBottom: 10,
  },
  moneyOverview: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  moneyBox: {
    flex: 1,
    alignItems: "center",
  },
  moneyLabel: {
    fontSize: 16,
    color: "#555",
  },
  moneyValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  logoutButton: {
    backgroundColor: "#ea5750ff",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 70,
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  authButton: {
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#50a0eaff",
    alignItems: "center",
    marginTop: 10,
  },
  authButtonText: {
    color: "#50a0eaff",
    fontSize: 16,
    fontWeight: "600",
  },
});

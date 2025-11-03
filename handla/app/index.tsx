import { useEffect } from "react";
import { View, Text } from "react-native";
import { useRouter } from "expo-router";

import { supabase } from "../services/auth/supabaseClient";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    supabase.auth.signOut().finally(() => {
      router.replace("/(auth)/login");
    });
  }, [router]);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Vent litt, laster inn...</Text>
    </View>
  );
}

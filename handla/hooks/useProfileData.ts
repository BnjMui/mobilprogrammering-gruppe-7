import { useEffect, useState } from "react";
import { supabase } from "../services/auth/supabaseClient";

export function useProfileData() {
  const [username, setUsername] = useState("Gjest");

  useEffect(() => {
    async function loadProfile() {
      const { data: userResult } = await supabase.auth.getUser();
      const userId = userResult?.user?.id;

      if (!userId) {
        setUsername("Gjest");
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("username")
        .eq("id", userId)
        .single();

      if (profile?.username) {
        setUsername(profile.username);
      } else {
        setUsername("Gjest");
      }
    }

    loadProfile();
  }, []);

  return username;
}

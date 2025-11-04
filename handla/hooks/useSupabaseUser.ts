import { useEffect, useState } from "react";

import { supabase } from "../services/auth/supabaseClient";

export function useSupabaseUser() {
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      const id = data.user?.id ?? null;
      setUserId(id);
    });
  }, []);

  return userId;
}

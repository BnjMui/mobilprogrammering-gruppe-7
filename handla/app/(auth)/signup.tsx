import { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Link, useRouter } from "expo-router";

import AuthScreen from "../../components/auth/AuthScreen";
import AuthTextInput from "../../components/auth/AuthTextInput";
import AuthButton from "../../components/auth/AuthButton";
import { supabase } from "../../services/auth/supabaseClient";

export default function SignupScreen() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const validateInputs = () => {
    const trimmedEmail = email.trim();
    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();

    if (!trimmedUsername) {
      setError("Skriv inn et brukernavn.");
      return false;
    }

    if (!trimmedEmail.includes("@") || !trimmedEmail.includes(".")) {
      setError("Skriv inn en gyldig e-postadresse.");
      return false;
    }

    if (trimmedPassword.length < 6) {
      setError("Passordet må være minst 6 tegn.");
      return false;
    }

    setError("");
    return true;
  };

  const handleSignup = async () => {
    if (!validateInputs()) {
      return;
    }

    setIsLoading(true);
    try {
      const trimmedEmail = email.trim();
      const trimmedPassword = password.trim();
      const trimmedUsername = username.trim();

      const { data, error: signUpError } = await supabase.auth.signUp({
        email: trimmedEmail,
        password: trimmedPassword,
      });

      if (signUpError) {
        setError(signUpError.message);
        return;
      }

      const userId = data.user?.id;

      if (!userId) {
        setError("Fant ikke brukeren etter registrering.");
        return;
      }

      const { error: profileError } = await supabase.from("profiles").insert({
        id: userId,
        username: trimmedUsername,
      });

      if (profileError) {
        setError(profileError.message);
        return;
      }

      router.replace("/(auth)/login");
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Kunne ikke opprette konto. Prøv igjen.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthScreen
      overskrift="Lag en konto"
      undertekst="Få oversikt over handlelistene dine og del dem med venner."
    >
      <View style={styles.form}>
        <AuthTextInput
          label="Brukernavn"
          placeholder="Brukernavn"
          autoCapitalize="none"
          value={username}
          onChangeText={setUsername}
          editable={!isLoading}
        />

        <AuthTextInput
          label="E-post"
          autoCapitalize="none"
          keyboardType="email-address"
          placeholder="bruker@eksempel.no"
          value={email}
          onChangeText={setEmail}
          editable={!isLoading}
        />

        <AuthTextInput
          label="Passord"
          secureTextEntry
          placeholder="Passord"
          value={password}
          onChangeText={setPassword}
          editable={!isLoading}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <AuthButton
          label="Opprett konto"
          loadingLabel="Oppretter konto..."
          onPress={handleSignup}
          loading={isLoading}
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Har du allerede en konto?</Text>
        <Link href="/(auth)/login" style={styles.link}>
          Logg inn
        </Link>
      </View>
    </AuthScreen>
  );
}

const styles = StyleSheet.create({
  form: {
    marginBottom: 24,
  },
  error: {
    color: "#d13c3c",
    marginBottom: 16,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  footerText: {
    fontSize: 16,
    color: "#333",
  },
  link: {
    fontSize: 16,
    color: "#50a0eaff",
    fontWeight: "600",
  },
});

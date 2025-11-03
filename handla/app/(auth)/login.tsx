import { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Link, useRouter } from "expo-router";

import AuthScreen from "../../components/auth/AuthScreen";
import AuthTextInput from "../../components/auth/AuthTextInput";
import AuthButton from "../../components/auth/AuthButton";
import { supabase } from "../../services/auth/supabaseClient";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const validateInputs = () => {
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail.includes("@")) {
      setError("Skriv inn en gyldig e-postadresse.");
      return false;
    }

    if (trimmedPassword.length < 7) {
      setError("Du trenger ikke å ha blockchain-kryptert passord, men det må i det minste ha 7 tegn.");
      return false;
    }

    setError("");
    return true;
  };

  const handleLogin = async () => {
    if (!validateInputs()) {
      return;
    }

    setIsLoading(true);
    try {
      const trimmedEmail = email.trim();
      const trimmedPassword = password.trim();

      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password: trimmedPassword,
      });

      if (signInError) {
        setError(signInError.message);
        return;
      }

      router.replace("/(home)");
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Teknologi er vanskelig, prøv igjen senere.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleContinue = async () => {
    setError("");
    router.push("/(home)");
  };

  return (
    <AuthScreen
      overskrift="Velkommen tilbake"
      undertekst="Logg inn for å se handlelistene dine."
    >
      <View style={styles.form}>
        <AuthTextInput
          label="E-post"
          placeholder="E-post"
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
          label="Logg inn"
          loadingLabel="Logger inn..."
          onPress={handleLogin}
          loading={isLoading}
        />
      </View>

      <AuthButton
        label="Fortsett uten å logge inn"
        variant="secondary"
        onPress={handleContinue}
        disabled={isLoading}
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Ny hos Handla?</Text>
        <Link href="/(auth)/signup" style={styles.link}>
          Opprett konto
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
    marginTop: 24,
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

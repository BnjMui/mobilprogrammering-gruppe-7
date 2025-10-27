import { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Link, useRouter } from "expo-router";

import AuthScreen from "../../components/auth/AuthScreen";
import AuthTextInput from "../../components/auth/AuthTextInput";
import AuthButton from "../../components/auth/AuthButton";

export default function SignupScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const validateInputs = () => {
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();
    const trimmedConfirm = confirmPassword.trim();

    if (!trimmedEmail.includes("@") || !trimmedEmail.includes(".")) {
      setError("Skriv inn en gyldig e-postadresse.");
      return false;
    }

    if (trimmedPassword.length < 6) {
      setError("Passordet må være minst 6 tegn.");
      return false;
    }

    if (trimmedPassword !== trimmedConfirm) {
      setError("Passordene må være like.");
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
      // vi erstatter med ekte registrering senere (Supabase)
      router.replace("/(auth)/login");
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Kunne ikke opprette konto. Prøv igjen.";
      setError(message);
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

        <AuthTextInput
          label="Bekreft passord"
          secureTextEntry
          placeholder="Gjenta passord"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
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

import { TouchableOpacity, Text, StyleSheet, GestureResponderEvent } from "react-native";

type AuthButtonProps = {
  label: string;
  onPress: (event: GestureResponderEvent) => void;
  variant?: "primary" | "secondary";
  disabled?: boolean;
  loading?: boolean;
  loadingLabel?: string;
};

export default function AuthButton({
  label,
  onPress,
  variant = "primary",
  disabled = false,
  loading = false,
  loadingLabel = "Vent litt...",
}: AuthButtonProps) {
  const isPrimary = variant === "primary";
  const buttonStyle = isPrimary ? styles.primaryButton : styles.secondaryButton;
  const textStyle = isPrimary ? styles.primaryText : styles.secondaryText;

  return (
    <TouchableOpacity
      style={[buttonStyle, (disabled || loading) && styles.disabled]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      <Text style={textStyle}>{loading ? loadingLabel : label}</Text>
    </TouchableOpacity>
  );
}

const baseButton = {
  borderRadius: 10,
  paddingVertical: 14,
  alignItems: "center" as const,
};

const styles = StyleSheet.create({
  primaryButton: {
    ...baseButton,
    backgroundColor: "#50a0eaff",
  },
  secondaryButton: {
    ...baseButton,
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
  },
  primaryText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  secondaryText: {
    color: "#333",
    fontSize: 16,
    fontWeight: "600",
  },
  disabled: {
    opacity: 0.6,
  },
});

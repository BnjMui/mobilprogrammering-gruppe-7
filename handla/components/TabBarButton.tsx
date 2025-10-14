import { type ComponentType } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

// Farger følger appens palett (kan også byttes etterhvert) slik at aktive faner føles klikkbare og inaktive forblir nøytrale.
const ACTIVE_COLOR = "#1199c6ff";
const INACTIVE_COLOR = "#000000ff";

// Hver knapp håndterer sin egen tilstand og utseende.
export type TabBarButtonProps = {
  label: string;
  Icon: ComponentType<{ color?: string; size?: number }>;
  isActive: boolean;
  onPress: () => void;
};

export default function TabBarButton({ label, Icon, isActive, onPress }: TabBarButtonProps) {
  // holder ikonfargen i synk med gjeldende tilstand.
  const iconColor = isActive ? ACTIVE_COLOR : INACTIVE_COLOR;

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: isActive }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        isActive && styles.buttonActive,
        pressed && styles.buttonPressed,
      ]}
    >
      <View style={styles.iconWrapper}>
        <Icon color={iconColor} size={25} />
      </View>
      <Text style={[styles.label, isActive ? styles.labelActive : styles.labelInactive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderRadius: 16,
    marginHorizontal: 4,
  },
  buttonActive: {
    backgroundColor: "rgba(10, 126, 164, 0.12)",
  },
  buttonPressed: {
    opacity: 0.7,
  },
  iconWrapper: {
    height: 26,
    justifyContent: "center",
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    marginTop: 4,
  },
  labelActive: {
    color: ACTIVE_COLOR,
  },
  labelInactive: {
    color: INACTIVE_COLOR,
  },
});

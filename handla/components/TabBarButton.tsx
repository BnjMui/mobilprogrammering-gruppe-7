import { type ComponentType } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

// Colours follow the app palette so active tabs feel clickable and inactive ones stay neutral.
const ACTIVE_COLOR = "#0a7ea4";
const INACTIVE_COLOR = "#000000ff";

// Each tab button receives everything it needs from the parent TabBar.
export type TabBarButtonProps = {
  label: string;
  Icon: ComponentType<{ color?: string; size?: number }>;
  isActive: boolean;
  onPress: () => void;
};

export default function TabBarButton({ label, Icon, isActive, onPress }: TabBarButtonProps) {
  // Keep icon colour in sync with the current state so the feedback feels instant.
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
      {/* Label styling mirrors the icon tint so both elements read as one control. */}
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

import { type ComponentType } from "react";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import TabBarButton from "./TabBarButton";

// Tabs describe themselves so the parent screen only decides the order and active key.
export type TabItem = {
  key: string;
  label: string;
  Icon: ComponentType<{ color?: string; size?: number }>;
};

export type TabBarProps = {
  activeKey: string;
  items: TabItem[];
  onSelect: (key: string) => void;
};

export default function TabBar({ activeKey, items, onSelect }: TabBarProps) {
  // Keep the bar clear of the iPhone home indicator but never float too high on other devices.
  const insets = useSafeAreaInsets();
  const bottomSpacing = Math.max(insets.bottom, 12);

  return (
    <View style={[styles.container, { paddingBottom: bottomSpacing }]}>
      <View style={styles.track}>
        {items.map((item) => (
          <TabBarButton
            key={item.key}
            Icon={item.Icon}
            label={item.label}
            isActive={item.key === activeKey}
            onPress={() => onSelect(item.key)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 0,
  },
  // Track is the pill background that holds each button.
  track: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    paddingHorizontal: 5,
    paddingVertical: 5,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
  },
});

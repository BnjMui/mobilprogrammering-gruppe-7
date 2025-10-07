import Ionicons from "@expo/vector-icons/Ionicons";

import { DEFAULT_ICON_COLOR, DEFAULT_ICON_SIZE, type TabIconProps } from "./types";

// kapsulert slik at fremtidige ikonendringer krever redigering kun på ett sted.
export default function ListIcon({ size = DEFAULT_ICON_SIZE, color = DEFAULT_ICON_COLOR }: TabIconProps) {
  return <Ionicons name="list-outline" size={size} color={color} />;
}

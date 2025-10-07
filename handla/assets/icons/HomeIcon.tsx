import Ionicons from "@expo/vector-icons/Ionicons";

import { DEFAULT_ICON_COLOR, DEFAULT_ICON_SIZE, type TabIconProps } from "./types";

// Encapsulated so future icon changes require edits in one place.
export default function HomeIcon({ size = DEFAULT_ICON_SIZE, color = DEFAULT_ICON_COLOR }: TabIconProps) {
  return <Ionicons name="home-outline" size={size} color={color} />;
}

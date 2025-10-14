import Ionicons from "@expo/vector-icons/Ionicons";

export type TabIconProps = {
  size?: number;
  color?: string;
};

const DEFAULT_ICON_SIZE = 25;
const DEFAULT_ICON_COLOR = "#000000ff";

const createTabIcon = (glyphName: keyof typeof Ionicons.glyphMap) =>
  function TabIcon({
    size = DEFAULT_ICON_SIZE,
    color = DEFAULT_ICON_COLOR,
  }: TabIconProps) {
    return <Ionicons name={glyphName} size={size} color={color} />;
  };

export const HomeIcon = createTabIcon("home-outline");
export const ListIcon = createTabIcon("list-outline");
export const GroupsIcon = createTabIcon("people-outline");
export const ProfileIcon = createTabIcon("person-outline");

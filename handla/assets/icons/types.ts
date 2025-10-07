// Shared shape for every icon so TabBar can pass size/colour without knowing implementation details.
export type TabIconProps = {
  size?: number;
  color?: string;
};

export const DEFAULT_ICON_SIZE = 25;
export const DEFAULT_ICON_COLOR = "#1f2933";

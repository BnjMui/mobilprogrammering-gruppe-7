// Delt form for alle ikoner slik at TabBar kan sende størrelse/farge uten å kjenne implementasjonsdetaljer.
// Dette gjør det også enkelt å bytte ikoner senere uten å endre noen forbrukere.
import { type ComponentType } from "react";

export type TabIconProps = {
  size?: number;
  color?: string;
};

export const DEFAULT_ICON_SIZE = 25;
export const DEFAULT_ICON_COLOR = "#1f2933";

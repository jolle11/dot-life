import type { Translations } from "./i18n/types";

export type ColorKey =
  | "colorRed"
  | "colorOrange"
  | "colorYellow"
  | "colorGreen"
  | "colorTeal"
  | "colorPink"
  | "colorGray"
  | "colorSky";

export interface MilestoneColor {
  value: string;
  nameKey: ColorKey;
}

// Blues and violets are left out: indigo is reserved for today.
export const MILESTONE_COLORS: MilestoneColor[] = [
  { value: "#ef4444", nameKey: "colorRed" },
  { value: "#f97316", nameKey: "colorOrange" },
  { value: "#eab308", nameKey: "colorYellow" },
  { value: "#22c55e", nameKey: "colorGreen" },
  { value: "#14b8a6", nameKey: "colorTeal" },
  { value: "#ec4899", nameKey: "colorPink" },
  { value: "#78716c", nameKey: "colorGray" },
  { value: "#0ea5e9", nameKey: "colorSky" },
];

/** Helper to get the translated name of a color */
export function getColorName(color: MilestoneColor, t: Translations): string {
  return t[color.nameKey];
}

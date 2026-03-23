import type { PresetName } from "@/types/mat";

export interface Preset {
  name: PresetName;
  label: string;
  surfaceColor: string;
  guideColor: string;
  dotColor: string; // color of the radio dot in the UI
}

export const PRESETS: Preset[] = [
  {
    name: "classic",
    label: "Classic",
    surfaceColor: "#1a5c45",
    guideColor: "#2dd4bf",
    dotColor: "#2dd4bf",
  },
  {
    name: "monochrome",
    label: "Monochrome",
    surfaceColor: "#1a1a1a",
    guideColor: "#ffffff",
    dotColor: "#888888",
  },
  {
    name: "neutral",
    label: "Neutral",
    surfaceColor: "#3a3530",
    guideColor: "#a89880",
    dotColor: "#a89880",
  },
  {
    name: "dark-red",
    label: "Dark Red",
    surfaceColor: "#5c1a1a",
    guideColor: "#f87171",
    dotColor: "#ef4444",
  },
  {
    name: "blue",
    label: "Blue",
    surfaceColor: "#1a2e5c",
    guideColor: "#60a5fa",
    dotColor: "#3b82f6",
  },
  {
    name: "warm-orange",
    label: "Warm Orange",
    surfaceColor: "#5c3a1a",
    guideColor: "#fb923c",
    dotColor: "#f97316",
  },
  {
    name: "pink",
    label: "Pink",
    surfaceColor: "#e85d9e",
    guideColor: "#ffffff",
    dotColor: "#f472b6",
  },
  {
    name: "teal",
    label: "Teal",
    surfaceColor: "#1a5c45",
    guideColor: "#2dd4bf",
    dotColor: "#14b8a6",
  },
  {
    name: "custom",
    label: "Custom",
    surfaceColor: "#1a5c45",
    guideColor: "#2dd4bf",
    dotColor: "transparent", // shown as a checkerboard / gradient border in UI
  },
];

export function getPreset(name: PresetName): Preset {
  return PRESETS.find((p) => p.name === name) ?? PRESETS[0];
}

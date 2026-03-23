export type Unit = "cm" | "in" | "px";

export type PresetName =
  | "classic"
  | "monochrome"
  | "neutral"
  | "dark-red"
  | "blue"
  | "warm-orange"
  | "pink"
  | "teal"
  | "custom";

export type ExportFormat = "svg" | "png";

export interface RadiusEntry {
  id: string;
  value: number;
}

export interface MatConfig {
  // Size
  unit: Unit;
  width: number;
  height: number;

  // Surface
  preset: PresetName;
  surfaceColor: string; // hex e.g. "#1a5c45"
  guideColor: string;   // hex e.g. "#2dd4bf"

  // Guides
  edgeTicks: boolean;
  numericGuides: boolean;
  font: string;          // CSS font-family value, e.g. "Geist Mono"
  grid: boolean;
  gridOpacity: number;   // 0–100 (percent)
  radiusGuides: boolean;
  radii: RadiusEntry[];  // up to 3
  tickMarks: boolean;    // tick marks on radius arcs
  angularSpacing: number; // degrees between ticks, e.g. 5
  angleGuides: boolean;  // dashed lines at 15/30/45/60°

  // Export
  exportFormat: ExportFormat;

  // Fine-tuning
  lineThickness: number;  // multiplier on all stroke widths, 0.25–4.0
  labelFontScale: number; // multiplier on numeric/angle label font size, 0.25–4.0
}

export const DEFAULT_CONFIG: MatConfig = {
  unit: "cm",
  width: 50,
  height: 35,
  preset: "teal",
  surfaceColor: "#1a5c45",
  guideColor: "#2dd4bf",
  edgeTicks: true,
  numericGuides: true,
  font: "Geist Mono",
  grid: true,
  gridOpacity: 90,
  radiusGuides: true,
  radii: [
    { id: "r1", value: 10 },
    { id: "r2", value: 20 },
    { id: "r3", value: 30 },
  ],
  tickMarks: true,
  angularSpacing: 5,
  angleGuides: true,
  exportFormat: "png",
  lineThickness: 1,
  labelFontScale: 1,
};

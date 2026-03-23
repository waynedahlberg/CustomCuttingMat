export interface FontOption {
  label: string;       // display name in dropdown
  value: string;       // value stored in MatConfig.font
  cssVar: string;      // CSS variable set in layout.tsx
  fallback: string;    // generic fallback
}

export const FONT_OPTIONS: FontOption[] = [
  {
    label: "Geist Mono",
    value: "Geist Mono",
    cssVar: "--font-geist-mono",
    fallback: "ui-monospace, monospace",
  },
  {
    label: "Geist Sans",
    value: "Geist Sans",
    cssVar: "--font-geist-sans",
    fallback: "ui-sans-serif, system-ui, sans-serif",
  },
  {
    label: "Inter",
    value: "Inter",
    cssVar: "--font-inter",
    fallback: "ui-sans-serif, system-ui, sans-serif",
  },
  {
    label: "Space Grotesk",
    value: "Space Grotesk",
    cssVar: "--font-space-grotesk",
    fallback: "ui-sans-serif, system-ui, sans-serif",
  },
  {
    label: "Space Mono",
    value: "Space Mono",
    cssVar: "--font-space-mono",
    fallback: "ui-monospace, monospace",
  },
  {
    label: "DM Mono",
    value: "DM Mono",
    cssVar: "--font-dm-mono",
    fallback: "ui-monospace, monospace",
  },
];

/** Returns a CSS font-family string that uses the CSS variable for the given font value */
export function getFontFamily(fontValue: string): string {
  const found = FONT_OPTIONS.find((f) => f.value === fontValue);
  if (!found) return fontValue;
  return `var(${found.cssVar}), ${found.fallback}`;
}

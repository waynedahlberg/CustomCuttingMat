import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      height: {
        "screen-dvh": "100dvh",
      },
      fontFamily: {
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui"],
      },
      colors: {
        // App shell palette — dark near-black background
        surface: {
          bg: "#111111",
          panel: "#1a1a1a",
          border: "#2a2a2a",
          hover: "#222222",
          active: "#2e2e2e",
        },
        text: {
          primary: "#e5e5e5",
          secondary: "#888888",
          muted: "#555555",
        },
        accent: {
          teal: "#2dd4bf",
          pink: "#f472b6",
        },
      },
      borderRadius: {
        panel: "8px",
        mat: "12px",
      },
      spacing: {
        sidebar: "320px",
      },
    },
  },
  plugins: [],
};

export default config;

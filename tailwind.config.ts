import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Derived directly from the official Fusion Infotech logo:
        // Deep steel slate (#2D3A49) + crisp sky-cerulean (#249FD4) + clean white/ice off-white (#F4F7FA)
        navy: {
          DEFAULT: "#2D3A49",
          deep: "#1D2733",
          panel: "#25313F",
          elevated: "#344456",
          border: "#425569",
        },
        cyan: {
          fiber: "#38B6E8",
          glow: "#7BD2F4",
          dim: "#187FB0",
        },
        amber: {
          signal: "#249FD4",
          hover: "#1A87B8",
        },
        surface: {
          light: "#F3F6F9",
          white: "#FFFFFF",
          line: "#D7E1EB",
        },
        ink: {
          dark: "#1F2A37",
          muted: "#4F6073",
          light: "#F5F8FB",
          dim: "#C7D3DF",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        fiber: "0 10px 30px rgba(36, 159, 212, 0.16)",
        amber: "0 6px 20px rgba(36, 159, 212, 0.28)",
        soft: "0 8px 32px rgba(29, 39, 51, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        accent: "hsl(var(--accent))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        border: "hsl(var(--border))",
        ring: "hsl(var(--ring))",
        cream: {
          DEFAULT: "#f5f0e8",
          light: "#faf8f5",
        },
        emerald: {
          DEFAULT: "#047857",
          light: "#059669",
          dark: "#065f46",
        },
        gold: {
          DEFAULT: "#b8860b",
          light: "#d4a017",
          muted: "#c9a227",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        arabic: ["var(--font-noto-naskh)", "serif"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;

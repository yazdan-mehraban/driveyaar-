import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "var(--color-bg-main)",
        canvasMuted: "var(--color-bg-secondary)",
        elevated: "var(--color-bg-elevated)",
        ink: "var(--color-text-primary)",
        inkSecondary: "var(--color-text-secondary)",
        inkMuted: "var(--color-text-muted)",
        accent: "var(--color-accent-primary)",
        accentHover: "var(--color-accent-primary-hover)",
        accentWarm: "var(--color-accent-secondary)",
        borderSubtle: "var(--color-border-subtle)",
        borderStrong: "var(--color-border-strong)",
      },
      fontFamily: {
        persian: ["var(--font-vazirmatn)", "system-ui", "sans-serif"],
        brand: ["var(--font-brand)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "var(--color-shadow-soft)",
        card: "var(--color-shadow-card)",
      },
      borderRadius: {
        luxury: "var(--radius-xl)",
      },
      transitionDuration: {
        theme: "350ms",
      },
    },
  },
  plugins: [],
} satisfies Config;
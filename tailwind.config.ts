import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        fg: "var(--fg)",
        muted: "var(--muted)",
        border: "var(--border)",
        accent: "var(--accent)",
        lime: "var(--lime)",
        amber: "var(--amber)",
        violet: "var(--violet)",
      },
      fontFamily: {
        display: ["Aptos Display", "Segoe UI Variable Display", "SF Pro Display", "system-ui", "sans-serif"],
        body: ["Aptos", "Segoe UI", "SF Pro Text", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Cascadia Mono", "SFMono-Regular", "ui-monospace", "monospace"],
      },
      boxShadow: {
        neon: "0 0 22px color-mix(in oklch, var(--accent) 42%, transparent)",
        glass: "0 24px 80px color-mix(in oklch, black 48%, transparent)",
      },
    },
  },
  plugins: [],
} satisfies Config;

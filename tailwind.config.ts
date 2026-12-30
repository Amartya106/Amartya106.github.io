import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#000000", panel: "#0e0e0e", ink: "#f2f2f2", muted: "#8c8c8c", accent: "#ffffff",
        line: "rgba(242,242,242,0.13)",
      },
      fontFamily: {
        sans: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      maxWidth: { page: "78rem" },
    },
  },
  plugins: [],
} satisfies Config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0E2A52",
          deep: "#0A1F3D",
          light: "#16406F",
        },
        ink: "#12233D",
        muted: "#5C6B80",
        accent: {
          DEFAULT: "#E8830C",
          dark: "#C46A08",
          soft: "#FDF1E3",
        },
        peach: {
          DEFAULT: "#FBF4EB",
          deep: "#F6EBDD",
        },
        line: "#E6E1D8",
        steel: "#1F6FB2",
      },
      fontFamily: {
        display: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["'DM Sans'", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(14, 42, 82, 0.14)",
        lift: "0 24px 50px -20px rgba(14, 42, 82, 0.25)",
        mockup: "0 30px 60px -24px rgba(14, 42, 82, 0.35)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;

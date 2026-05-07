import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#171717",
        panel: "#ffffff",
        muted: "#f4f6f8",
        line: "#d9dee7",
        brand: "#0f766e",
        accent: "#b45309",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        bin: {
          bg: "var(--bin-bg)",
          surface: "var(--bin-surface)",
          surface2: "var(--bin-surface-2)",
          border: "var(--bin-border)",
          text: "var(--bin-text)",
          muted: "var(--bin-muted)",
          saffron: "#F2A93B",
          terracotta: "#D4553A",
          emerald: "#1F6F5C",
          sand: "#F4EBDD"
        }
      },
      fontFamily: {
        serif: ["var(--font-noto-serif)", "Georgia", "serif"],
        sans: ["var(--font-noto-sans)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;

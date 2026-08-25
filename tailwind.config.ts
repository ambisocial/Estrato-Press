import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#0f172a",
        estrato: {
          50: "#eef4ff",
          100: "#dbe6ff",
          500: "#4f6ef7",
          600: "#3f56d6",
          700: "#3444a8",
        },
      },
    },
  },
  plugins: [],
};

export default config;

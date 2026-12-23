import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: { 700: "#B91F2B", 600: "#D92732", 500: "#EF343B", 100: "#FCE8E7" },
        ink: { 900: "#211B1A", 700: "#514744", 500: "#817572" },
        cream: { 50: "#FFFCF8", 100: "#F8F1E9" },
        border: "#EAE2DB",
      },
      maxWidth: { content: "1200px" },
    },
  },
  plugins: [],
};

export default config;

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
        background: "#F8F7FF",
        accent: "#7C3AED",
        "accent-pink": "#EC4899",
        "text-main": "#1E1B4B",
        "text-sub": "#6B7280",
        border: "#EDE9FE",
      },
      backgroundImage: {
        grad: "linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)",
        "grad-soft": "linear-gradient(135deg, #EDE9FE 0%, #FCE7F3 100%)",
      },
      fontFamily: {
        sans: [
          "Noto Sans JP",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
        nunito: ["Nunito", "sans-serif"],
      },
      borderRadius: {
        "2xl": "18px",
        pill: "99px",
      },
    },
  },
  plugins: [],
};

export default config;

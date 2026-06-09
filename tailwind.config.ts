import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          DEFAULT: "#0D5C3A",
          light: "#1A7A4F",
          dark: "#083D26",
          50: "#E8F5EF",
          100: "#C3E3D4",
          200: "#9DD0B8",
          300: "#6FB896",
          400: "#3D9F72",
          500: "#1A7A4F",
          600: "#0D5C3A",
          700: "#083D26",
          800: "#042014",
          900: "#010D08",
        },
        gold: {
          DEFAULT: "#C9A84C",
          light: "#E2C06A",
          dark: "#A88835",
          50: "#FDF8EC",
          100: "#F8EDCA",
          200: "#F0D896",
          300: "#E8C362",
          400: "#C9A84C",
          500: "#A88835",
          600: "#876921",
          700: "#654D14",
          800: "#42310A",
          900: "#1E1503",
        },
        saffron: {
          DEFAULT: "#E07B39",
          light: "#F29055",
          dark: "#C46020",
        },
        cream: "#FAF7F2",
        charcoal: "#1C1C1E",
      },
      fontFamily: {
        heading: ["'Playfair Display'", "serif"],
        subheading: ["'Cormorant Garamond'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-gradient":
          "linear-gradient(135deg, #083D26 0%, #0D5C3A 40%, #1A7A4F 70%, #0D5C3A 100%)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        shimmer: "shimmer 2s linear infinite",
        "fade-up": "fadeUp 0.8s ease forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

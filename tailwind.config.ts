import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Paleta Oliva Garden
        olive: {
          50: "#F5F6F3",
          100: "#E8EBE3",
          200: "#D1D7C7",
          300: "#B4BEAA",
          400: "#8A9775",
          500: "#3D4F3D", // Principal
          600: "#2F3E2F",
          700: "#232E23",
          800: "#1A221A",
          900: "#131813",
          950: "#0A0D0A",
        },
        terracotta: {
          50: "#FDF5F3",
          100: "#F9E6E1",
          200: "#F3CEC3",
          300: "#ECB5A5",
          400: "#E09D87",
          500: "#D4816E", // Principal
          600: "#C15E48",
          700: "#984736",
          800: "#6F3428",
          900: "#46211A",
          950: "#2A140F",
        },
        cream: {
          50: "#FEFDFB",
          100: "#F9F7F1",
          200: "#F5F1E8", // Principal
          300: "#EDE7D9",
          400: "#E0D7C3",
          500: "#D3C8AD",
          600: "#B8A787",
          700: "#9D8661",
          800: "#7A6748",
          900: "#574830",
          950: "#2B2418",
        },
        gold: {
          50: "#FAF8F0",
          100: "#F4EED9",
          200: "#E9DDB3",
          300: "#DDCC8D",
          400: "#D6BA70",
          500: "#C9A962", // Principal
          600: "#B38F3F",
          700: "#8A6D2F",
          800: "#614C21",
          900: "#382C13",
          950: "#1C1609",
        },
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Raleway", "Helvetica", "Arial", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-olive": "linear-gradient(135deg, #3D4F3D 0%, #2F3E2F 100%)",
        "gradient-warm": "linear-gradient(135deg, #D4816E 0%, #C9A962 100%)",
        "noise": "url('/images/noise-texture.png')",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out forwards",
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-in": "slideIn 0.8s ease-out forwards",
        "slide-in-right": "slideInRight 0.8s ease-out forwards",
        "scale-in": "scaleIn 0.6s ease-out forwards",
        "parallax": "parallax 20s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideIn: {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        parallax: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-15px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
      },
      boxShadow: {
        "olive": "0 10px 40px -15px rgba(61, 79, 61, 0.3)",
        "olive-lg": "0 20px 60px -20px rgba(61, 79, 61, 0.4)",
        "warm": "0 10px 40px -15px rgba(212, 129, 110, 0.3)",
        "warm-lg": "0 20px 60px -20px rgba(212, 129, 110, 0.4)",
        "gold": "0 5px 25px -10px rgba(201, 169, 98, 0.5)",
      },
    },
  },
  plugins: [],
};

export default config;

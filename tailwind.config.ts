import type { Config } from "tailwindcss";
import { PluginAPI } from "tailwindcss/types/config";
import twAnimate from "tailwindcss-animate";
import plugin from "tailwindcss/plugin";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./views/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "480px", // smaller than sm
        sm: "640px",
        md: "768px",
        mlg: "900px", // between md and lg
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
        "3xl": "1920px", // ultra-wide screens
        "4xl": "2560px",
      },
      colors: {
        accent: {
          "01": "#FFFBF9",
          "02": "#B4C3EE",
          "03": "#FFA413",
          "04": "#E57F25",
        },
        brown: {
          "01": "#9B7551",
          "02": "#9B7551",
          "03": "#805F40",
          "04": "#593F26",
        },
        blue: {
          "01": "#DCF7FF",
          "02": "#ACEDFF",
          "03": "#21E0F1",
          "04": "#08C7FB",
        },
        green: {
          "01": "#199789",
          "02": "#38A576",
          "03": "#22855B",
          "04": "#1A7850",
        },
        dark: "#1B1D28",
      },
    },
  },
  plugins: [
    twAnimate,
    plugin(function ({ addBase, addComponents, addUtilities }: PluginAPI) {
      addBase({});
      addComponents({
        ".ty-outline": {
          "@apply text-[8.19px] font-normal leading-[120%]": {},
        },
        ".ty-subtext": {
          "@apply text-[10.24px] font-normal leading-[120%]": {},
        },
        ".ty-subtitle": {
          "@apply text-[12.8px] font-normal leading-[120%]": {},
        },
        ".ty-descriptions": {
          "@apply text-[14px] font-normal leading-[120%]": {},
        },
        ".ty-title": {
          "@apply text-[14px] font-bold leading-[120%]": {},
        },
        ".ty-subheading": {
          "@apply text-[20px] font-normal leading-[120%]": {},
        },
        ".ty-h6": {
          "@apply text-[20px] font-normal leading-[120%]": {},
        },
        ".ty-h5": {
          "@apply text-[25px] font-normal leading-[120%]": {},
        },
        ".ty-h4": {
          "@apply text-[31.25px] font-normal leading-[120%]": {},
        },
        ".ty-h3": {
          "@apply text-[39.06px] font-normal  leading-[120%]": {},
        },
        ".ty-h2": {
          "@apply text-[48.83px] font-normal leading-[120%]": {},
        },
        ".ty-h1": {
          "@apply text-[61.04px] font-normal leading-[120%]": {},
        },
        ".ty-display": {
          "@apply text-[128px] font-normal leading-[80%]": {},
        },
      });
      addUtilities({
        ".tap-highlight-color": {
          "-webkit-tap-highlight-color": "rgba(0, 0, 0, 0)",
        },
      });
    }),
  ],
};
export default config;

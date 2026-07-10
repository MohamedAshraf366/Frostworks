import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FFF8EC",
        parchment: "#FBEFDD",
        steel: {
          50: "#F4F5F6",
          100: "#E4E7E9",
          200: "#C9CDD1",
          300: "#A9AFB5",
          400: "#7C848B",
          500: "#5A6167",
          600: "#3F4448",
          700: "#2E3235",
          800: "#212426",
          900: "#17191A",
        },
        cherry: "#E4463A",
        flavor: {
          vanilla: "#F3E4C2",
          chocolate: "#6F4A32",
          strawberry: "#F16D86",
          mint: "#5FC9B4",
          mango: "#FFB347",
          blueberry: "#7267D6",
          caramel: "#D3A24C",
          pistachio: "#93AE6A",
        },
      },
      fontFamily: {
        display: ["var(--font-fredoka)", "system-ui", "sans-serif"],
        body: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        steel: "inset 0 1px 0 rgba(255,255,255,0.35), inset 0 -6px 10px rgba(0,0,0,0.18), 0 8px 20px rgba(23,25,26,0.18)",
        button: "0 4px 0 rgba(0,0,0,0.25)",
      },
      keyframes: {
        drip: {
          "0%": { transform: "scaleY(0)", opacity: "0" },
          "10%": { opacity: "1" },
          "100%": { transform: "scaleY(1)", opacity: "1" },
        },
        wobble: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "50%": { transform: "rotate(-2deg)" },
        },
        "pulse-soft": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.04)" },
        },
      },
      animation: {
        drip: "drip 900ms cubic-bezier(.2,.8,.2,1) forwards",
        wobble: "wobble 2.6s ease-in-out infinite",
        "pulse-soft": "pulse-soft 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;

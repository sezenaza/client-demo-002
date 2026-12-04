import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#142B45",
          deep: "#0E1F33",
          soft: "#1E3A57",
        },
        copper: {
          DEFAULT: "#C47B45",
          light: "#D69A6B",
          deep: "#A8632F",
        },
        mist: "#F4F6F8",
        charcoal: "#232B33",
        slateink: "#5A6672",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-archivo)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      boxShadow: {
        card: "0 1px 2px rgba(20,43,69,0.06), 0 12px 32px -12px rgba(20,43,69,0.18)",
        lift: "0 24px 60px -24px rgba(20,43,69,0.35)",
      },
      maxWidth: {
        shell: "1240px",
      },
    },
  },
  plugins: [],
};

export default config;

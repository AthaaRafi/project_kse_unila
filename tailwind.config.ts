import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./providers/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        calm: "0 24px 80px rgba(0, 0, 0, 0.28)",
      },
      colors: {
        abyss: "#071217",
        mist: "#95aba7",
        shell: "#12212a",
        tide: "#8ce0d0",
        warm: "#f1c9bc",
      },
      backgroundImage: {
        "screen-glow":
          "radial-gradient(circle at top, rgba(140, 224, 208, 0.24), transparent 38%), radial-gradient(circle at bottom left, rgba(241, 201, 188, 0.12), transparent 28%)",
      },
    },
  },
  plugins: [],
};

export default config;

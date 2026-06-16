import type { Config } from "tailwindcss";

const config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 18px 50px rgba(31, 28, 25, 0.08)",
      },
    },
  },
  plugins: [],
} satisfies Config;

export default config;

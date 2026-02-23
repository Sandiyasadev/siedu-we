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
        primary: {
          DEFAULT: "#1E6FEA",
          hover: "#1556C4",
          light: "#E8F4FF",
        },
        secondary: {
          DEFAULT: "#00B4D8",
          light: "#B8E6F5",
        },
        accent: {
          purple: "#9B5DE5",
          green: "#00A86B",
          red: "#E63946",
        },
        text: {
          primary: "#1A1A1A",
          secondary: "#6B7280",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
};

export default config;

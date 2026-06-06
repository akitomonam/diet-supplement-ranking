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
        // === Modern Clinical Wellness palette ===
        // New semantic tokens
        coral: "#FF4D6D",
        "coral-deep": "#E63757",
        "coral-soft": "#FFE3E9",
        mint: "#2BC4A4",
        "mint-deep": "#1FA98C",
        "mint-soft": "#DCF6EF",
        ink: "#161A32",
        "ink-soft": "#3A3F5C",
        cloud: "#F7F6FB",
        "cloud-deep": "#EFEEF7",
        lilac: "#EEE9FF",

        // Legacy token names remapped to the new palette so existing
        // class references shift to the new look automatically.
        cream: "#F7F6FB",
        "warm-white": "#FFFFFF",
        charcoal: "#161A32",
        "warm-gray": "#6B6B7B",
        terracotta: "#FF4D6D",
        "terracotta-deep": "#E63757",
        "dark-green": "#161A32",
        gold: "#F5B731",
        silver: "#B8C0CC",
        bronze: "#D08B4F",
        sage: "#2BC4A4",
      },
      fontFamily: {
        // Sora drives the modern geometric headings; Noto keeps JP legibility.
        serif: ["var(--font-sora)", "var(--font-noto-sans-jp)", "sans-serif"],
        sans: ["var(--font-noto-sans-jp)", "sans-serif"],
        display: ["var(--font-sora)", "var(--font-noto-sans-jp)", "sans-serif"],
        accent: ["var(--font-sora)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px rgba(22, 26, 50, 0.05)",
        float: "0 20px 45px rgba(255, 77, 109, 0.18)",
        glass: "0 8px 32px rgba(22, 26, 50, 0.08)",
      },
      backgroundImage: {
        "coral-glow":
          "radial-gradient(circle at 30% 30%, rgba(255,77,109,0.18), transparent 60%)",
        "mint-glow":
          "radial-gradient(circle at 70% 40%, rgba(43,196,164,0.16), transparent 60%)",
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
        shimmer: "shimmer 2.4s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.78" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx,mdx}",
    "./config/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", ...defaultTheme.fontFamily.sans],
        heading: ["var(--font-inter-heading)", ...defaultTheme.fontFamily.sans],
      },
      colors: {
        background: "#FFFFFF",
        foreground: "#1E293B",

        /**
         * PRIMARY — zieleń wprost z logo (#3AFA00, próbka z pikseli napisu
         * REKLAMA). hsl(106 100% 49%) — bardzo jasna, więc:
         *  · przyciski = CIEMNY tekst na zieleni (kontrast 12:1),
         *  · zielony tekst na bieli = primary-800 (5.8:1).
         * Biały tekst na primary-500 dałby 1.3:1 i jest zakazany.
         */
        primary: {
          50: "#F2FEEE",
          100: "#E1FDD8",
          200: "#BEFCAC",
          300: "#90FB6F",
          400: "#64FC36",
          500: "#3AFA00",
          600: "#2DCA02",
          700: "#1F9B03",
          800: "#157704",
          900: "#0F5C05",
          950: "#063003",
          DEFAULT: "#3AFA00",
        },

        /**
         * BRAND-RED — czerwień napisu „Twoja” z logo, ta sama rodzina co oczy
         * żaby (#99140C). Kontrast 4.9:1 zarówno na bieli, jak i pod białym
         * tekstem, więc działa w obie strony.
         */
        brand: {
          50: "#FEECEC",
          100: "#FDD8DA",
          200: "#FBB4B7",
          300: "#F7858A",
          400: "#EF4349",
          500: "#DF161D",
          600: "#BD0F15",
          700: "#990A11",
          800: "#7A0A10",
          900: "#5C0A0E",
          950: "#330406",
          DEFAULT: "#DF161D",
        },

        /** TOE — pomarańcz palców żaby. Akcent trzeciego rzędu (oceny, dane). */
        toe: {
          100: "#FDEBD6",
          200: "#F9D0A5",
          300: "#F4AF60",
          400: "#EE902B",
          500: "#D9760F",
          600: "#B8600B",
          700: "#A3540A",
          800: "#7E4108",
          900: "#5E3106",
          DEFAULT: "#EE902B",
        },

        /**
         * FOREST — neutralna skala z zielonym podbarwieniem, zdjęta z tła
         * fotografii żaby. Ciemne sekcje i navbar; jasne odcienie jako
         * alternatywa dla zimnej szarości.
         */
        forest: {
          50: "#F6F8F2",
          100: "#E9F0E3",
          200: "#D2E0C8",
          300: "#AFC4AB",
          400: "#8BA385",
          500: "#63775D",
          600: "#465440",
          700: "#2E3A2A",
          800: "#1B2618",
          900: "#101A0E",
          950: "#080F07",
        },

        /** INK — chłodna neutralna do tekstu na jasnych powierzchniach. */
        ink: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          700: "#334155",
          800: "#1E293B",
          900: "#0F172A",
          950: "#080D1A",
        },
      },
      boxShadow: {
        card: "0 1px 2px 0 rgb(16 26 14 / 0.04), 0 8px 24px -8px rgb(16 26 14 / 0.10)",
        lift: "0 24px 48px -20px rgb(8 15 7 / 0.35)",
        glow: "0 18px 40px -14px rgb(58 250 0 / 0.45)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "grow-bar": {
          from: { transform: "scaleY(0.15)" },
          to: { transform: "scaleY(1)" },
        },
        /* Skok żaby — odpalany przy każdej odpowiedzi w pomocniku. */
        hop: {
          "0%, 100%": { transform: "translateY(0) scaleY(1)" },
          "18%": { transform: "translateY(4%) scaleY(0.92)" },
          "45%": { transform: "translateY(-16%) scaleY(1.04)" },
          "72%": { transform: "translateY(0) scaleY(0.97)" },
          "86%": { transform: "translateY(-5%) scaleY(1)" },
        },
        bob: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
        "grow-bar": "grow-bar 0.9s cubic-bezier(0.16, 1, 0.3, 1) both",
        hop: "hop 0.75s cubic-bezier(0.34, 1.3, 0.64, 1)",
        bob: "bob 3.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

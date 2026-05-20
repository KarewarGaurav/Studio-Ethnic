/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "2.5rem",
        "2xl": "3rem",
      },
    },
    extend: {
      colors: {
        bone: {
          DEFAULT: "#F5EFE6",
          50: "#FBF7F0",
          100: "#F5EFE6",
          200: "#ECE3D2",
          300: "#D9C9AE",
        },
        ink: {
          900: "#0E0C0A",
          950: "#070605",
          800: "#161311",
          700: "#1F1B18",
        },
        crimson: {
          300: "#E2625F",
          400: "#C93B36",
          500: "#A51616",
          600: "#7E0F0F",
          700: "#5A0808",
        },
        gold: {
          300: "#E7CE9B",
          400: "#C9A465",
          500: "#A0813F",
        },
      },
      fontFamily: {
        display: ["Cinzel", "Playfair Display", "serif"],
        serif: ["Cormorant Garamond", "Playfair Display", "Georgia", "serif"],
        sans: ["Montserrat", "Poppins", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.18em",
        widest3: "0.32em",
        widest4: "0.46em",
      },
      maxWidth: {
        luxury: "1320px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        shimmer: "shimmer 6s linear infinite",
        floaty: "floaty 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

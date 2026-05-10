import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'acacia-teal': '#11A6A6',
        'acacia-pink': '#FF709F',
        'acacia-orange': '#FF8A50',
        'acacia-yellow': '#FFD14A',
        'acacia-gold': '#A39162',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'pulse-vibrant': 'pulseVibrant 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'tour-vibe': 'tourVibe 2s ease-in-out infinite alternate',
        'slow-zoom-out': 'slowZoomOut 15s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(15px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseVibrant: {
          '0%, 100%': { opacity: '0.8', boxShadow: '0 0 10px rgba(17, 166, 166, 0.4)' },
          '50%': { opacity: '1', boxShadow: '0 0 20px rgba(17, 166, 166, 0.6)' },
        },
        tourVibe: {
          '0%': { boxShadow: '0 0 15px rgba(255, 138, 80, 0.5)' },
          '100%': { boxShadow: '0 0 25px rgba(255, 138, 80, 0.8)' },
        },
        slowZoomOut: {
          '0%': { transform: 'scale(1.1) translateY(0)' },
          '100%': { transform: 'scale(1.0) translateY(-5%)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
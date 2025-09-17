/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(210, 70%, 50%)",
        accent: "hsl(160, 70%, 45%)",
        background: "hsl(220, 15%, 98%)",
        surface: "hsl(0, 0%, 100%)",
        muted: "hsl(210, 40%, 96%)",
        border: "hsl(214, 32%, 91%)",
        input: "hsl(214, 32%, 91%)",
        ring: "hsl(210, 70%, 50%)",
        foreground: "hsl(222, 84%, 4.9%)",
        "muted-foreground": "hsl(215, 16%, 46.9%)",
        "destructive": "hsl(0, 84%, 60%)",
        "destructive-foreground": "hsl(210, 40%, 98%)",
      },
      borderRadius: {
        lg: "16px",
        md: "10px",
        sm: "6px",
      },
      spacing: {
        lg: "20px",
        md: "12px",
        sm: "8px",
      },
      boxShadow: {
        card: "0 4px 12px hsla(210, 50%, 15%, 0.06)",
      },
      animation: {
        "fade-in": "fadeIn 300ms cubic-bezier(0.4, 0, 0.2, 1)",
        "slide-in": "slideIn 300ms cubic-bezier(0.4, 0, 0.2, 1)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideIn: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
}
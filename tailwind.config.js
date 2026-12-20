/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./data/**/*.ts"],
  theme: {
    extend: {
      colors: { night: "#0B1026", mist: "#F5F7FF" },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      keyframes: {
        float: { "0%,100%": { transform: "translate(0,0) scale(1)" }, "50%": { transform: "translate(40px,-30px) scale(1.15)" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        shine: { to: { backgroundPosition: "200% center" } },
        nudge: { "0%,100%": { transform: "translateX(0)" }, "50%": { transform: "translateX(8px)" } },
        blink: { "50%": { opacity: "0" } },
      },
      animation: {
        float: "float 14s ease-in-out infinite",
        "float-slow": "float 20s ease-in-out infinite reverse",
        marquee: "marquee 40s linear infinite",
        shine: "shine 6s linear infinite",
        nudge: "nudge 1.6s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
      },
    },
  },
  plugins: [],
};

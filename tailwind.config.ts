import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
        "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    black: "#050505",
                    dark: "#0A0A0A",
                    charcoal: "#121212",
                    blue: "#002855", // Deep luxury blue
                    accent: "#D4AF37", // Gold accent (optional)
                    ice: "#E0F7FA", // Cool highlight
                },
            },
            fontFamily: {
                sans: ["var(--font-outfit)"],
                display: ["var(--font-cinzel)"],
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
        },
    },
    plugins: [],
};
export default config;

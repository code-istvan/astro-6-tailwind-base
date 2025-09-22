/** @type {import('tailwindcss').Config} */
export default {
    content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
    theme: {
        extend: {
            colors: {
                primary: "#3b82f6",
                secondary: "#64748b",
                accent: "#f59e0b",
                "text-light": "#d1d5db",
                "bg-dark": "#1f2937",
            },
            fontFamily: {
                sans: ["Inter", "system-ui", "sans-serif"],
                serif: ["Merriweather", "Georgia", "serif"],
                mono: ["JetBrains Mono", "monospace"],
                brand: ["Montserrat", "sans-serif"], // Custom font
            },
        },
    },
    plugins: [],
};

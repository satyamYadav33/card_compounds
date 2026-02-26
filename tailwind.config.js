/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                void: '#080A06',
                acid: '#C8F400',
                neon: '#00FF87',
                ghost: '#EEFCE8',
                muted: '#7A8A72',
                panel: '#0D110C',
                'panel-light': '#111610',
            },
            fontFamily: {
                display: ['Sora', 'sans-serif'],
                drama: ['Instrument Serif', 'serif'],
                mono: ['Fira Code', 'monospace'],
            },
            borderRadius: {
                '2xl': '1rem',
                '3xl': '1.5rem',
                '4xl': '2rem',
                'pill': '9999px',
            },
            animation: {
                'scroll': 'scroll 30s linear infinite',
                'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
            },
            keyframes: {
                scroll: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                'pulse-dot': {
                    '0%, 100%': { opacity: '1', transform: 'scale(1)' },
                    '50%': { opacity: '0.5', transform: 'scale(0.8)' },
                },
            },
        },
    },
    plugins: [],
}

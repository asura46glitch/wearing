/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    black: '#F9F9F9', // Primary Background (Alabaster)
                    charcoal: '#FFFFFF', // Secondary background (Cards - Pure White)
                    dark: '#F5F5F5',
                    mid: '#E0E0E0', // Borders (Light Silver Grey)
                    gray: '#888888',
                    silver: '#555555', // Subtitle text
                    light: '#0A0A0A',
                    white: '#0A0A0A', // Crisp Text (Jet Black)
                    gold: '#2A2E35', // Accent Gunmetal
                    'gold-light': '#4A505A', // Accent Hover
                }
            },
            fontFamily: {
                sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
                display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-in-out',
                'slide-up': 'slideUp 0.4s ease-out',
                'shimmer': 'shimmer 1.5s infinite',
                'marquee': 'marquee 25s linear infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                marquee: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                kenburns: {
                    '0%': { transform: 'scale(1)' },
                    '100%': { transform: 'scale(1.1)' }
                }
            },
        },
    },
    plugins: [],
}

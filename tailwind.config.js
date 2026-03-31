/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        fin: {
          bg: '#050A18',
          'bg-alt': '#0B1224',
          card: 'rgba(15, 23, 42, 0.55)',
          'card-solid': '#0F172A',
          teal: '#06D6A0',
          'teal-dim': 'rgba(6, 214, 160, 0.12)',
          cyan: '#4CC9F0',
          violet: '#7B61FF',
          'violet-dim': 'rgba(123, 97, 255, 0.12)',
          coral: '#FF6B6B',
          'coral-dim': 'rgba(255, 107, 107, 0.12)',
          amber: '#FFD166',
          'amber-dim': 'rgba(255, 209, 102, 0.12)',
          border: 'rgba(148, 163, 184, 0.08)',
          'border-hover': 'rgba(148, 163, 184, 0.18)',
          'text-primary': '#F1F5F9',
          'text-secondary': '#94A3B8',
          'text-muted': '#64748B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'mesh-gradient': 'radial-gradient(at 20% 80%, rgba(6,214,160,0.08) 0%, transparent 50%), radial-gradient(at 80% 20%, rgba(123,97,255,0.08) 0%, transparent 50%), radial-gradient(at 50% 50%, rgba(76,201,240,0.04) 0%, transparent 60%)',
        'gradient-teal': 'linear-gradient(135deg, #06D6A0, #4CC9F0)',
        'gradient-violet': 'linear-gradient(135deg, #7B61FF, #4CC9F0)',
        'gradient-coral': 'linear-gradient(135deg, #FF6B6B, #FFD166)',
        'gradient-mixed': 'linear-gradient(135deg, #06D6A0, #7B61FF)',
      },
      boxShadow: {
        'glow-teal': '0 0 30px rgba(6, 214, 160, 0.15)',
        'glow-violet': '0 0 30px rgba(123, 97, 255, 0.15)',
        'glow-coral': '0 0 30px rgba(255, 107, 107, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-right': 'slideRight 0.4s ease-out',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
        'gradient-shift': 'gradientShift 8s ease-in-out infinite',
        'border-glow': 'borderGlow 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        borderGlow: {
          '0%, 100%': { borderColor: 'rgba(6, 214, 160, 0.2)' },
          '50%': { borderColor: 'rgba(123, 97, 255, 0.3)' },
        },
      },
    },
  },
  plugins: [],
}

/**
 * Sistema de Diseño - Tokens y Constantes
 * Diseño moderno tipo SaaS premium con glassmorphism
 */

export const designTokens = {
  // Colores
  colors: {
    primary: {
      50: '#f5f3ff',
      100: '#ede9fe',
      500: '#a855f7',
      600: '#9333ea',
      700: '#7e22ce',
    },
    secondary: {
      500: '#3b82f6',
      600: '#2563eb',
    },
    background: {
      base: '#0f172a', // slate-950
      elevated: '#1e293b', // slate-900
      card: 'rgba(30, 41, 59, 0.5)', // slate-900/50
    },
    border: {
      subtle: 'rgba(255, 255, 255, 0.1)',
      emphasis: 'rgba(168, 85, 247, 0.3)',
    },
  },

  // Espaciado
  spacing: {
    xs: '0.25rem', // 4px
    sm: '0.5rem', // 8px
    md: '1rem', // 16px
    lg: '1.5rem', // 24px
    xl: '2rem', // 32px
    '2xl': '3rem', // 48px
  },

  // Bordes redondeados
  radius: {
    sm: '0.375rem', // 6px
    md: '0.5rem', // 8px
    lg: '0.75rem', // 12px
    xl: '1rem', // 16px
    '2xl': '1.5rem', // 24px
    full: '9999px',
  },

  // Sombras
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    glow: '0 0 20px rgba(168, 85, 247, 0.4)',
  },

  // Transiciones
  transitions: {
    fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
    base: '200ms cubic-bezier(0.4, 0, 0.2, 1)',
    slow: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
  },
}

// Clases CSS reutilizables
export const glassEffect = 'bg-slate-900/50 backdrop-blur-xl border border-white/10'
export const cardHover = 'hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-200'
export const buttonPrimary = 'bg-gradient-to-r from-purple-500 to-blue-500 hover:shadow-lg hover:shadow-purple-500/50 transition-all'

// =============================================
// GeoMystik -- Design Tokens
// =============================================

export const tokens = {
  colors: {
    primary: {
      bergblau: '#1B3A5C',
      gletschertuerkis: '#4ECDC4',
    },
    secondary: {
      sandstein: '#D4A574',
      felsengrau: '#6B7B8D',
    },
    accent: {
      goldocker: '#C4963C',
      alpenrot: '#B8475E',
    },
    neutral: {
      pergament: '#F5F0E8',
      anthrazit: '#2C3E50',
      nebel: '#E8E4DF',
      weiss: '#FFFFFF',
    },
    semantic: {
      success: '#2ECC71',
      warning: '#F39C12',
      error: '#E74C3C',
      info: '#3498DB',
    },
    stufen: {
      TAELER: '#4ECDC4',
      GIPFEL: '#C4963C',
      GIPFELKREUZ: '#B8475E',
    },
  },
} as const;

export type StufenFarbe = keyof typeof tokens.colors.stufen;

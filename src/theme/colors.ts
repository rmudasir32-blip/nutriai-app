export const colors = {
  // Backgrounds
  bg: '#0B0F0E',
  bgElev: '#111816',
  card: '#151D1B',
  cardElev: '#1B2522',
  border: '#22312D',
  borderSubtle: '#1A2421',

  // Brand greens
  green: '#34D27A',
  greenStrong: '#22C062',
  greenSoft: '#0F2A1E',
  greenGlow: 'rgba(52, 210, 122, 0.18)',
  greenRing: 'rgba(52, 210, 122, 0.55)',

  // Macros
  protein: '#34D27A',
  carbs: '#F7B955',
  fat: '#5BA8FF',

  // Status
  success: '#34D27A',
  warn: '#F7B955',
  danger: '#FF6B6B',
  info: '#5BA8FF',
  water: '#5BA8FF',

  // Text
  text: '#FFFFFF',
  textMuted: '#9BB0A8',
  textDim: '#6E8079',
  textPlaceholder: '#52635D',

  // Misc
  overlay: 'rgba(0,0,0,0.55)',
  white: '#FFFFFF',
  black: '#000000',
  premiumGold: '#F7CB6A',
  premiumGoldStrong: '#E0A93B',
} as const;

export type ColorKey = keyof typeof colors;

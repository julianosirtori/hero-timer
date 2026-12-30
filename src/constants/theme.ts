import type { ViewStyle } from 'react-native';

export type ThemeMode = 'dark' | 'light';
export type AccentName = 'yellow' | 'red' | 'green' | 'blue' | 'purple';

const modeColors = {
  dark: {
    background: '#101318',
    surface: '#1A1F27',
    raised: '#262D38',
    border: '#2E3642',
    text: '#F4F1EA',
    textMuted: '#A3ABB8',
    danger: '#FF7A6B',
  },
  light: {
    background: '#F4F2ED',
    surface: '#FFFFFF',
    raised: '#E3E0D8',
    border: '#CFCBC1',
    text: '#171A20',
    textMuted: '#565E6B',
    danger: '#B3261E',
  },
};

/** `onLight` is the readable version of the accent for text and icons on the light theme. */
export const ACCENTS: Record<AccentName, { accent: string; onAccent: string; onLight: string }> = {
  yellow: { accent: '#FFB81C', onAccent: '#171204', onLight: '#8A5A00' },
  red: { accent: '#FF6B5E', onAccent: '#1F0503', onLight: '#B3261E' },
  green: { accent: '#3DD68C', onAccent: '#04170D', onLight: '#0B6B3E' },
  blue: { accent: '#5AA9FF', onAccent: '#04121F', onLight: '#1259B0' },
  purple: { accent: '#B79CFF', onAccent: '#120A24', onLight: '#6A3FC4' },
};

/** Timer phases keep the same colors in every theme, so they are always recognizable. */
const phaseColors = {
  white: '#FFFFFF',
  prepare: '#FFB81C',
  onPrepare: '#171204',
  rest: '#1F6FEB',
  finished: '#1E9E62',
};

export function createColors(mode: ThemeMode, accentName: AccentName) {
  const { accent, onAccent, onLight } = ACCENTS[accentName];
  return {
    ...modeColors[mode],
    ...phaseColors,
    accent,
    onAccent,
    accentText: mode === 'light' ? onLight : accent,
  };
}

export type Colors = ReturnType<typeof createColors>;

export const fonts = {
  bold: 'BarlowCondensed_700Bold',
  semiBold: 'BarlowCondensed_600SemiBold',
} as const;

export const SCREEN_PADDING = 20;

/** Keeps content readable on tablets and desktop browsers. */
export const centeredContent: ViewStyle = { width: '100%', maxWidth: 720, alignSelf: 'center' };

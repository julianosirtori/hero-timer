import type { ViewStyle } from 'react-native';

export const colors = {
  background: '#101318',
  surface: '#1A1F27',
  raised: '#262D38',
  border: '#2E3642',
  text: '#F4F1EA',
  textMuted: '#A3ABB8',
  white: '#FFFFFF',
  accent: '#FFB81C',
  onAccent: '#171204',
  rest: '#1F6FEB',
  finished: '#1E9E62',
  danger: '#FF7A6B',
} as const;

export const fonts = {
  bold: 'BarlowCondensed_700Bold',
  semiBold: 'BarlowCondensed_600SemiBold',
} as const;

export const SCREEN_PADDING = 20;

/** Keeps content readable on tablets and desktop browsers. */
export const centeredContent: ViewStyle = { width: '100%', maxWidth: 720, alignSelf: 'center' };

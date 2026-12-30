import { useMemo } from 'react';
import type { TextStyle, ViewStyle } from 'react-native';

import { createColors, type Colors } from '@/constants/theme';
import { useAppState } from '@/state/store';

export function useColors(): Colors {
  const theme = useAppState((state) => state.settings.theme);
  const accent = useAppState((state) => state.settings.accent);
  return useMemo(() => createColors(theme, accent), [theme, accent]);
}

/** Returns a hook whose styles follow the chosen theme. */
export function createThemedStyles<Styles extends Record<string, ViewStyle | TextStyle>>(
  build: (colors: Colors) => Styles,
) {
  return function useStyles(): Styles {
    const colors = useColors();
    return useMemo(() => build(colors), [colors]);
  };
}

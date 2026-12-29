import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '@/constants/theme';

export function ScreenTitle({ children, action }: { children: string; action?: ReactNode }) {
  return (
    <View style={styles.container}>
      <Text accessibilityRole="header" style={styles.title}>
        {children}
      </Text>
      <View style={styles.action}>{action}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 48,
  },
  // Lines the icon up with the content edge, past the padding of its touch area.
  action: { marginRight: -10 },
  title: { color: colors.text, fontFamily: fonts.bold, fontSize: 38 },
});

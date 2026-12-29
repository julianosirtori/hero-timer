import { StyleSheet, Text } from 'react-native';

import { colors, fonts } from '@/constants/theme';

export function SectionTitle({ children }: { children: string }) {
  return (
    <Text accessibilityRole="header" style={styles.title}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.text, fontFamily: fonts.bold, fontSize: 24 },
});

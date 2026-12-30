import { Text } from 'react-native';

import { fonts } from '@/constants/theme';
import { createThemedStyles } from '@/hooks/useColors';

export function SectionTitle({ children }: { children: string }) {
  const styles = useStyles();
  return (
    <Text accessibilityRole="header" style={styles.title}>
      {children}
    </Text>
  );
}

const useStyles = createThemedStyles((colors) => ({
  title: { color: colors.text, fontFamily: fonts.bold, fontSize: 24 },
}));

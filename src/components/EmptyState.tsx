import type { PropsWithChildren } from 'react';
import { Text, View } from 'react-native';

import { fonts } from '@/constants/theme';
import { createThemedStyles } from '@/hooks/useColors';

type EmptyStateProps = PropsWithChildren<{ title: string; message?: string }>;

export function EmptyState({ title, message, children }: EmptyStateProps) {
  const styles = useStyles();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {children}
    </View>
  );
}

const useStyles = createThemedStyles((colors) => ({
  container: { alignItems: 'center', gap: 10, paddingVertical: 48, paddingHorizontal: 24 },
  title: { color: colors.text, fontFamily: fonts.bold, fontSize: 26, textAlign: 'center' },
  message: {
    color: colors.textMuted,
    fontSize: 16,
    lineHeight: 23,
    textAlign: 'center',
    marginBottom: 8,
  },
}));

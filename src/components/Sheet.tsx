import type { PropsWithChildren, ReactNode } from 'react';
import { Modal, Platform, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { centeredContent, SCREEN_PADDING } from '@/constants/theme';
import { createThemedStyles } from '@/hooks/useColors';
import { useStrings } from '@/hooks/useStrings';

import { IconButton } from './IconButton';
import { ScreenTitle } from './ScreenTitle';

type SheetProps = PropsWithChildren<{ title: string; footer?: ReactNode; onClose: () => void }>;

export function Sheet({ title, footer, onClose, children }: SheetProps) {
  const styles = useStyles();
  const strings = useStrings();
  const insets = useSafeAreaInsets();
  return (
    <Modal
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
      supportedOrientations={['portrait', 'landscape']}
    >
      <View
        style={[
          styles.container,
          {
            // The iOS sheet already starts below the status bar.
            paddingTop: (Platform.OS === 'ios' ? 0 : insets.top) + 12,
            paddingBottom: insets.bottom + 12,
            paddingLeft: insets.left,
            paddingRight: insets.right,
          },
        ]}
      >
        <View style={styles.section}>
          <ScreenTitle
            action={
              <IconButton
                icon="checkmark"
                accessibilityLabel={strings.common.done}
                onPress={onClose}
              />
            }
          >
            {title}
          </ScreenTitle>
        </View>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          style={styles.scroll}
          contentContainerStyle={[styles.section, styles.content]}
        >
          {children}
        </ScrollView>
        {footer ? <View style={[styles.section, styles.footer]}>{footer}</View> : null}
      </View>
    </Modal>
  );
}

const useStyles = createThemedStyles((colors) => ({
  container: { flex: 1, backgroundColor: colors.background },
  section: { ...centeredContent, paddingHorizontal: SCREEN_PADDING },
  scroll: { flex: 1 },
  content: { gap: 24, paddingVertical: 12 },
  footer: { flexDirection: 'row', gap: 12, paddingTop: 12 },
}));

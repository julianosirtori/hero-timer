import { Modal, Text, View } from 'react-native';

import { fonts } from '@/constants/theme';
import { createThemedStyles } from '@/hooks/useColors';
import { useStrings } from '@/hooks/useStrings';
import { dismissDialog, useDialog } from '@/state/dialog';

import { Button } from './Button';

/** Renders the dialogs opened with `showDialog`. `Alert` is not available on the web. */
export function DialogHost() {
  const styles = useStyles();
  const strings = useStrings();
  const dialog = useDialog();
  if (!dialog) return null;

  const { title, message, confirmation } = dialog;
  const confirm = () => {
    dismissDialog();
    confirmation?.onConfirm();
  };
  return (
    <Modal
      transparent
      animationType="fade"
      onRequestClose={dismissDialog}
      supportedOrientations={['portrait', 'landscape']}
    >
      <View style={styles.backdrop}>
        <View accessibilityViewIsModal style={styles.card}>
          <Text accessibilityRole="header" style={styles.title}>
            {title}
          </Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.actions}>
            <Button
              variant="secondary"
              label={confirmation ? strings.common.cancel : strings.common.ok}
              style={styles.action}
              onPress={dismissDialog}
            />
            {confirmation ? (
              <Button
                variant="danger"
                label={confirmation.label}
                style={styles.action}
                onPress={confirm}
              />
            ) : null}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const useStyles = createThemedStyles((colors) => ({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  card: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 16,
    padding: 20,
    gap: 10,
    backgroundColor: colors.surface,
  },
  title: { color: colors.text, fontFamily: fonts.bold, fontSize: 26 },
  message: { color: colors.text, fontSize: 16, lineHeight: 23 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 10 },
  action: { flex: 1 },
}));

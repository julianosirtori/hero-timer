import Ionicons from '@expo/vector-icons/Ionicons';
import { TextInput, View } from 'react-native';

import { createThemedStyles, useColors } from '@/hooks/useColors';
import { useStrings } from '@/hooks/useStrings';

import { IconButton } from './IconButton';

export function SearchField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const colors = useColors();
  const styles = useStyles();
  const strings = useStrings();
  return (
    <View style={styles.container}>
      <Ionicons name="search" size={20} color={colors.textMuted} />
      <TextInput
        accessibilityLabel={strings.heroes.search}
        autoCapitalize="none"
        autoCorrect={false}
        onChangeText={onChange}
        placeholder={strings.heroes.searchPlaceholder}
        placeholderTextColor={colors.textMuted}
        style={styles.input}
        value={value}
      />
      {value ? (
        <IconButton
          icon="close-circle"
          accessibilityLabel={strings.heroes.clearSearch}
          color={colors.textMuted}
          onPress={() => onChange('')}
        />
      ) : null}
    </View>
  );
}

const useStyles = createThemedStyles((colors) => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 50,
    paddingLeft: 14,
    borderRadius: 12,
    backgroundColor: colors.surface,
  },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: 50,
    paddingHorizontal: 10,
    color: colors.text,
    fontSize: 17,
  },
}));

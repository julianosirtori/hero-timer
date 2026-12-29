import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, TextInput, View } from 'react-native';

import { colors } from '@/constants/theme';
import { strings } from '@/i18n/ptBR';

import { IconButton } from './IconButton';

export function SearchField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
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

const styles = StyleSheet.create({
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
});

import { Pressable, Text, View } from 'react-native';

import { fonts } from '@/constants/theme';
import { createThemedStyles } from '@/hooks/useColors';

type ChipProps = {
  label: string;
  isSelected: boolean;
  role: 'checkbox' | 'radio';
  /** Shows a dot of this color before the label. */
  swatch?: string;
  onPress: () => void;
};

export function Chip({ label, isSelected, role, swatch, onPress }: ChipProps) {
  const styles = useStyles();
  return (
    <Pressable
      accessibilityRole={role}
      aria-checked={isSelected}
      onPress={onPress}
      style={[styles.chip, isSelected && styles.selectedChip]}
    >
      {swatch ? <View style={[styles.swatch, { backgroundColor: swatch }]} /> : null}
      <Text style={[styles.label, isSelected && styles.selectedLabel]}>{label}</Text>
    </Pressable>
  );
}

const useStyles = createThemedStyles((colors) => ({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 44,
    borderRadius: 10,
    paddingHorizontal: 14,
    backgroundColor: colors.surface,
  },
  selectedChip: { backgroundColor: colors.text },
  swatch: { width: 16, height: 16, borderRadius: 8 },
  label: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 17 },
  selectedLabel: { color: colors.background },
}));

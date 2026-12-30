import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, Text, View } from 'react-native';

import { fonts } from '@/constants/theme';
import { createThemedStyles, useColors } from '@/hooks/useColors';
import { useStrings } from '@/hooks/useStrings';

type StepperProps = {
  label: string;
  value: number;
  step?: number;
  min: number;
  max: number;
  formatValue?: (value: number) => string;
  onChange: (value: number) => void;
};

export function Stepper({
  label,
  value,
  step = 1,
  min,
  max,
  formatValue = String,
  onChange,
}: StepperProps) {
  const styles = useStyles();
  const strings = useStrings();
  const changeBy = (delta: number) => onChange(Math.min(max, Math.max(min, value + delta)));
  const displayValue = formatValue(value);
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.controls}>
        <StepButton
          icon="remove"
          accessibilityLabel={strings.common.decrease(label)}
          disabled={value <= min}
          onPress={() => changeBy(-step)}
        />
        <Text accessibilityLabel={`${label}: ${displayValue}`} style={styles.value}>
          {displayValue}
        </Text>
        <StepButton
          icon="add"
          accessibilityLabel={strings.common.increase(label)}
          disabled={value >= max}
          onPress={() => changeBy(step)}
        />
      </View>
    </View>
  );
}

type StepButtonProps = {
  icon: 'add' | 'remove';
  accessibilityLabel: string;
  disabled: boolean;
  onPress: () => void;
};

function StepButton({ icon, accessibilityLabel, disabled, onPress }: StepButtonProps) {
  const colors = useColors();
  const styles = useStyles();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.stepButton,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Ionicons name={icon} size={24} color={colors.text} />
    </Pressable>
  );
}

const useStyles = createThemedStyles((colors) => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingVertical: 10,
  },
  label: { color: colors.text, fontSize: 17, flexShrink: 1 },
  controls: { flexDirection: 'row', alignItems: 'center' },
  value: {
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 30,
    minWidth: 104,
    textAlign: 'center',
  },
  stepButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.raised,
  },
  pressed: { backgroundColor: colors.border },
  disabled: { opacity: 0.4 },
}));

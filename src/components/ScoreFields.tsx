import { Text, TextInput, View } from 'react-native';

import { fonts } from '@/constants/theme';
import type { ResultFormValues } from '@/domain/resultForm';
import type { ScoreType } from '@/domain/results';
import { createThemedStyles, useColors } from '@/hooks/useColors';
import { useStrings } from '@/hooks/useStrings';

type ScoreFieldName = 'hours' | 'minutes' | 'seconds' | 'rounds' | 'reps';
type ScoreField = {
  name: ScoreFieldName;
  labelKey: 'hours' | 'minutes' | 'seconds' | 'rounds' | 'extraReps' | 'totalReps';
  maxLength: number;
};

const fieldsByScoreType: Record<ScoreType, ScoreField[]> = {
  time: [
    { name: 'hours', labelKey: 'hours', maxLength: 2 },
    { name: 'minutes', labelKey: 'minutes', maxLength: 3 },
    { name: 'seconds', labelKey: 'seconds', maxLength: 2 },
  ],
  rounds: [
    { name: 'rounds', labelKey: 'rounds', maxLength: 3 },
    { name: 'reps', labelKey: 'extraReps', maxLength: 5 },
  ],
  reps: [{ name: 'reps', labelKey: 'totalReps', maxLength: 5 }],
};

type ScoreFieldsProps = {
  scoreType: ScoreType;
  values: ResultFormValues;
  onChange: (changes: Partial<ResultFormValues>) => void;
};

export function ScoreFields({ scoreType, values, onChange }: ScoreFieldsProps) {
  const colors = useColors();
  const styles = useStyles();
  const labels = useStrings().results;
  return (
    <View style={styles.container}>
      {fieldsByScoreType[scoreType].map(({ name, labelKey, maxLength }) => (
        <View key={name} style={styles.field}>
          <Text style={styles.label}>{labels[labelKey]}</Text>
          <TextInput
            accessibilityLabel={labels[labelKey]}
            keyboardType="number-pad"
            maxLength={maxLength}
            onChangeText={(text) => onChange({ [name]: text.replace(/\D/g, '') })}
            placeholder="0"
            placeholderTextColor={colors.textMuted}
            selectTextOnFocus
            style={styles.input}
            value={values[name]}
          />
        </View>
      ))}
    </View>
  );
}

const useStyles = createThemedStyles((colors) => ({
  container: { flexDirection: 'row', gap: 10 },
  field: { flex: 1, gap: 8 },
  label: { color: colors.text, fontSize: 16 },
  input: {
    width: '100%',
    minHeight: 76,
    borderRadius: 12,
    textAlign: 'center',
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 44,
    backgroundColor: colors.surface,
  },
}));

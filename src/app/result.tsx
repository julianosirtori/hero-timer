import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { ScoreFields } from '@/components/ScoreFields';
import { SegmentedControl, type SegmentOption } from '@/components/SegmentedControl';
import { centeredContent, fonts, SCREEN_PADDING } from '@/constants/theme';
import { findHero, type Hero } from '@/data/heroes';
import type { Level } from '@/data/scaling';
import { maskDisplayDate } from '@/domain/dates';
import { createFormValues, validateResultForm, type ResultFormValues } from '@/domain/resultForm';
import { findRecord, type Result } from '@/domain/results';
import { createThemedStyles, useColors } from '@/hooks/useColors';
import { strings } from '@/i18n/ptBR';
import { showDialog } from '@/state/dialog';
import { deleteResult, getAppState, saveResult } from '@/state/store';

const HEADER_HEIGHT = 44;

const levelOptions: SegmentOption<'rx' | 'scaled'>[] = [
  { value: 'rx', label: strings.common.rx },
  { value: 'scaled', label: strings.common.scaled },
];

const labels = strings.results;

const createResultId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

const parseAmount = (value: string | undefined) =>
  value === undefined ? undefined : Number(value);

type ResultScreenParams = {
  heroId: string;
  resultId?: string;
  time?: string;
  rounds?: string;
  level?: Level;
  notes?: string;
};

export default function ResultScreen() {
  const {
    heroId,
    resultId,
    time,
    rounds,
    level = 'rx',
    notes,
  } = useLocalSearchParams<ResultScreenParams>();
  const hero = findHero(heroId);
  if (!hero) {
    return (
      <EmptyState title={strings.heroes.notFoundTitle}>
        <Button label={strings.heroes.browse} onPress={() => router.navigate('/heroes')} />
      </EmptyState>
    );
  }
  const initialResult = {
    time: parseAmount(time),
    rounds: parseAmount(rounds),
    rx: level === 'rx',
    notes,
  };
  return <ResultForm hero={hero} resultId={resultId} initialResult={initialResult} />;
}

type ResultFormProps = {
  hero: Hero;
  resultId?: string;
  /** Score, level and notes of the workout just done, used to fill in a new result. */
  initialResult: Partial<Result>;
};

function ResultForm({ hero, resultId, initialResult }: ResultFormProps) {
  const colors = useColors();
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const [existingResult] = useState(() => getAppState().results.find(({ id }) => id === resultId));
  const [values, setValues] = useState(() => createFormValues(existingResult ?? initialResult));
  const [error, setError] = useState<string | null>(null);

  const updateValues = (changes: Partial<ResultFormValues>) =>
    setValues((current) => ({ ...current, ...changes }));

  const returnToHero = (isNewRecord: boolean) =>
    router.dismissTo({
      pathname: '/hero/[id]',
      params: { id: hero.id, newRecord: String(isNewRecord) },
    });

  const handleSave = () => {
    const validation = validateResultForm(values, hero.scoreType);
    if (!validation.ok) {
      setError(validation.error);
      return;
    }
    const result: Result = {
      id: existingResult?.id ?? createResultId(),
      createdAt: existingResult?.createdAt ?? Date.now(),
      heroId: hero.id,
      ...validation.value,
    };
    saveResult(result);

    const heroResults = getAppState().results.filter(({ heroId }) => heroId === hero.id);
    const isRecord = findRecord(heroResults, hero.scoreType)?.id === result.id;
    returnToHero(isRecord && !existingResult);
  };

  const handleDelete = (id: string) =>
    showDialog({
      title: labels.removeTitle,
      message: labels.removeMessage,
      confirmation: {
        label: labels.removeConfirm,
        onConfirm: () => {
          deleteResult(id);
          returnToHero(false);
        },
      },
    });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={insets.top + HEADER_HEIGHT}
      style={styles.screen}
    >
      <Stack.Screen options={{ title: existingResult ? labels.editTitle : labels.createTitle }} />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.content,
          {
            paddingLeft: insets.left + SCREEN_PADDING,
            paddingRight: insets.right + SCREEN_PADDING,
            paddingBottom: insets.bottom + 24,
          },
        ]}
      >
        <Text style={styles.heroName}>{hero.name}</Text>

        <ScoreFields scoreType={hero.scoreType} values={values} onChange={updateValues} />
        <SegmentedControl
          options={levelOptions}
          value={values.rx ? 'rx' : 'scaled'}
          onChange={(level) => updateValues({ rx: level === 'rx' })}
        />

        <View style={styles.field}>
          <Text style={styles.label}>{labels.date}</Text>
          <TextInput
            accessibilityLabel={labels.date}
            keyboardType="number-pad"
            onChangeText={(text) => updateValues({ date: maskDisplayDate(text) })}
            placeholder={labels.datePlaceholder}
            placeholderTextColor={colors.textMuted}
            style={styles.input}
            value={values.date}
          />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>{labels.notes}</Text>
          <TextInput
            accessibilityLabel={labels.notes}
            multiline
            onChangeText={(notes) => updateValues({ notes })}
            style={[styles.input, styles.notesInput]}
            value={values.notes}
          />
        </View>

        {error ? (
          <Text accessibilityRole="alert" style={styles.error}>
            {error}
          </Text>
        ) : null}
        <Button label={labels.save} onPress={handleSave} />
        {existingResult ? (
          <Button
            variant="danger"
            label={labels.remove}
            onPress={() => handleDelete(existingResult.id)}
          />
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const useStyles = createThemedStyles((colors) => ({
  screen: { flex: 1 },
  content: { ...centeredContent, gap: 22 },
  heroName: { color: colors.text, fontFamily: fonts.bold, fontSize: 40 },
  field: { gap: 8 },
  label: { color: colors.text, fontSize: 16 },
  input: {
    padding: 14,
    borderRadius: 12,
    color: colors.text,
    fontSize: 17,
    backgroundColor: colors.surface,
  },
  notesInput: { minHeight: 96, textAlignVertical: 'top' },
  error: { color: colors.danger, fontSize: 16 },
}));

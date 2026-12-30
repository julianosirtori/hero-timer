import Ionicons from '@expo/vector-icons/Ionicons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { IconButton } from '@/components/IconButton';
import { MovementList } from '@/components/MovementList';
import { SectionTitle } from '@/components/SectionTitle';
import { SegmentedControl, type SegmentOption } from '@/components/SegmentedControl';
import { centeredContent, fonts, SCREEN_PADDING } from '@/constants/theme';
import { findHero, getFormatLabel, type Hero } from '@/data/heroes';
import { scaleHero, type Level } from '@/data/scaling';
import { formatIsoDate } from '@/domain/dates';
import { formatScore } from '@/domain/format';
import { compareByMostRecent, findRecord, type Result } from '@/domain/results';
import { createThemedStyles, useColors } from '@/hooks/useColors';
import { strings } from '@/i18n/ptBR';
import { toggleFavorite, useAppState } from '@/state/store';

const levelOptions: SegmentOption<Level>[] = [
  { value: 'rx', label: strings.heroes.levels.rx },
  { value: 'intermediate', label: strings.heroes.levels.intermediate },
  { value: 'beginner', label: strings.heroes.levels.beginner },
];

export default function HeroScreen() {
  const { id, newRecord } = useLocalSearchParams<{ id: string; newRecord?: string }>();
  const hero = findHero(id);
  if (!hero) {
    return (
      <EmptyState title={strings.heroes.notFoundTitle}>
        <Button label={strings.heroes.browse} onPress={() => router.navigate('/heroes')} />
      </EmptyState>
    );
  }
  return <HeroDetails hero={hero} isNewRecord={newRecord === 'true'} />;
}

function HeroDetails({ hero, isNewRecord }: { hero: Hero; isNewRecord: boolean }) {
  const colors = useColors();
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const isFavorite = useAppState((state) => state.favoriteIds.includes(hero.id));
  const [level, setLevel] = useState<Level>('rx');
  const allResults = useAppState((state) => state.results);
  const heroResults = useMemo(
    () => allResults.filter(({ heroId }) => heroId === hero.id).sort(compareByMostRecent),
    [allResults, hero.id],
  );
  const scaledHero = scaleHero(hero, level);
  const record = findRecord(heroResults, hero.scoreType);

  const openResultForm = (resultId?: string) =>
    router.push({
      pathname: '/result',
      params: { heroId: hero.id, ...(resultId ? { resultId } : { level }) },
    });

  return (
    <View style={[styles.screen, { paddingLeft: insets.left, paddingRight: insets.right }]}>
      <Stack.Screen
        options={{
          headerRight: () => (
            <IconButton
              icon={isFavorite ? 'star' : 'star-outline'}
              color={isFavorite ? colors.accentText : colors.text}
              accessibilityLabel={
                isFavorite ? strings.heroes.removeFavorite : strings.heroes.addFavorite
              }
              onPress={() => toggleFavorite(hero.id)}
            />
          ),
        }}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={styles.name}>
          {hero.name}
        </Text>

        {record ? <RecordCard hero={hero} record={record} isNewRecord={isNewRecord} /> : null}

        <View style={styles.workout}>
          <SegmentedControl options={levelOptions} value={level} onChange={setLevel} />
          <Text style={styles.format}>{getFormatLabel(scaledHero)}</Text>
          <MovementList hero={scaledHero} />
          {level === 'rx' ? null : <Text style={styles.hint}>{strings.heroes.scaledHint}</Text>}
          {hero.hasLoads ? <Text style={styles.hint}>{strings.heroes.loadsHint}</Text> : null}
        </View>

        {heroResults.length > 0 ? (
          <View>
            <SectionTitle>{strings.heroes.history}</SectionTitle>
            {heroResults.map((result) => (
              <ResultRow
                key={result.id}
                result={result}
                score={formatScore(result, hero.scoreType)}
                onPress={() => openResultForm(result.id)}
              />
            ))}
          </View>
        ) : null}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
        <Button
          variant="secondary"
          label={strings.heroes.log}
          style={styles.footerButton}
          onPress={() => openResultForm()}
        />
        <Button
          icon="play"
          label={strings.heroes.startNow}
          style={styles.footerButton}
          onPress={() => router.push({ pathname: '/workout', params: { heroId: hero.id, level } })}
        />
      </View>
    </View>
  );
}

type RecordCardProps = { hero: Hero; record: Result; isNewRecord: boolean };

function RecordCard({ hero, record, isNewRecord }: RecordCardProps) {
  const styles = useStyles();
  return (
    <View accessible style={styles.recordCard}>
      <Text style={styles.recordTitle}>
        {isNewRecord ? strings.heroes.newRecord : strings.heroes.record}
      </Text>
      <Text style={styles.recordScore}>{formatScore(record, hero.scoreType)}</Text>
      <Text style={styles.recordDate}>
        {strings.common.dateAndLevel(formatIsoDate(record.date), record.rx)}
      </Text>
    </View>
  );
}

type ResultRowProps = { result: Result; score: string; onPress: () => void };

function ResultRow({ result, score, onPress }: ResultRowProps) {
  const colors = useColors();
  const styles = useStyles();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityHint={strings.heroes.editHint}
      onPress={onPress}
      style={({ pressed }) => [styles.resultRow, pressed && styles.pressed]}
    >
      <View style={styles.resultDetails}>
        <Text style={styles.resultDate}>
          {strings.common.dateAndLevel(formatIsoDate(result.date), result.rx)}
        </Text>
        {result.notes ? <Text style={styles.hint}>{result.notes}</Text> : null}
      </View>
      <Text style={styles.resultScore}>{score}</Text>
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </Pressable>
  );
}

const useStyles = createThemedStyles((colors) => ({
  screen: { flex: 1 },
  content: { ...centeredContent, gap: 20, paddingHorizontal: SCREEN_PADDING, paddingBottom: 24 },
  name: { color: colors.text, fontFamily: fonts.bold, fontSize: 52, lineHeight: 60 },
  format: { color: colors.textMuted, fontFamily: fonts.semiBold, fontSize: 22 },
  workout: { gap: 12 },
  hint: { color: colors.textMuted, fontSize: 15, lineHeight: 21 },
  recordCard: { backgroundColor: colors.accent, borderRadius: 16, padding: 16 },
  recordTitle: { color: colors.onAccent, fontFamily: fonts.semiBold, fontSize: 20 },
  recordScore: { color: colors.onAccent, fontFamily: fonts.bold, fontSize: 60, lineHeight: 66 },
  recordDate: { color: colors.onAccent, fontSize: 15 },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 60,
    paddingVertical: 8,
  },
  pressed: { opacity: 0.6 },
  resultDetails: { flex: 1 },
  resultDate: { color: colors.text, fontSize: 16 },
  resultScore: { color: colors.text, fontFamily: fonts.bold, fontSize: 26 },
  footer: {
    ...centeredContent,
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  footerButton: { flex: 1 },
}));

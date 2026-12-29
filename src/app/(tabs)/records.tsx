import { router } from 'expo-router';
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { HeroListItem } from '@/components/HeroListItem';
import { ScreenTitle } from '@/components/ScreenTitle';
import { SectionTitle } from '@/components/SectionTitle';
import { TabScrollView } from '@/components/TabScrollView';
import { colors, fonts } from '@/constants/theme';
import { findHero, HEROES, type Hero } from '@/data/heroes';
import { formatIsoDate } from '@/domain/dates';
import { formatScore } from '@/domain/format';
import { compareByMostRecent, findRecord, groupByHero, type Result } from '@/domain/results';
import { strings } from '@/i18n/ptBR';
import { useAppState } from '@/state/store';

type HeroRecord = { hero: Hero; record: Result };

function getHeroRecords(results: Result[]): HeroRecord[] {
  return [...groupByHero(results)]
    .flatMap(([heroId, heroResults]) => {
      const hero = findHero(heroId);
      const record = hero && findRecord(heroResults, hero.scoreType);
      return hero && record ? [{ hero, record }] : [];
    })
    .sort((a, b) => compareByMostRecent(a.record, b.record));
}

const openHero = (id: string) => router.push({ pathname: '/hero/[id]', params: { id } });

export default function RecordsScreen() {
  const results = useAppState((state) => state.results);
  const heroRecords = useMemo(() => getHeroRecords(results), [results]);
  const completedPercentage = (heroRecords.length / HEROES.length) * 100;

  return (
    <TabScrollView>
      <ScreenTitle>{strings.tabs.records}</ScreenTitle>
      <View style={styles.progress}>
        <Text style={styles.completedCount}>
          {heroRecords.length}
          <Text style={styles.totalCount}>{strings.records.completed(HEROES.length)}</Text>
        </Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${completedPercentage}%` }]} />
        </View>
      </View>
      {heroRecords.length === 0 ? (
        <EmptyState title={strings.records.emptyTitle} message={strings.records.emptyMessage}>
          <Button label={strings.records.browse} onPress={() => router.navigate('/heroes')} />
        </EmptyState>
      ) : (
        <View>
          <SectionTitle>{strings.records.recent}</SectionTitle>
          {heroRecords.map(({ hero, record }) => (
            <HeroListItem
              key={hero.id}
              heroId={hero.id}
              name={hero.name}
              description={strings.common.dateAndLevel(formatIsoDate(record.date), record.rx)}
              score={formatScore(record, hero.scoreType)}
              onPress={openHero}
            />
          ))}
        </View>
      )}
    </TabScrollView>
  );
}

const styles = StyleSheet.create({
  progress: { gap: 10 },
  completedCount: { color: colors.accent, fontFamily: fonts.bold, fontSize: 64 },
  totalCount: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 24 },
  progressTrack: { height: 8, borderRadius: 4, overflow: 'hidden', backgroundColor: colors.raised },
  progressFill: { height: 8, backgroundColor: colors.accent },
});

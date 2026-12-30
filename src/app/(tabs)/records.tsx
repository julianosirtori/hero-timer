import { router } from 'expo-router';
import { useMemo } from 'react';
import { Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { HeroListItem } from '@/components/HeroListItem';
import { ScreenTitle } from '@/components/ScreenTitle';
import { TabScrollView } from '@/components/TabScrollView';
import { fonts } from '@/constants/theme';
import { findHero, HEROES, type Hero } from '@/data/heroes';
import { formatIsoDate } from '@/domain/dates';
import { formatScore } from '@/domain/format';
import { compareByMostRecent, findRecord, groupByHero, type Result } from '@/domain/results';
import { createThemedStyles } from '@/hooks/useColors';
import { useStrings } from '@/hooks/useStrings';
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
  const styles = useStyles();
  const strings = useStrings();
  const results = useAppState((state) => state.results);
  const heroRecords = useMemo(() => getHeroRecords(results), [results]);

  return (
    <TabScrollView>
      <ScreenTitle>{strings.tabs.records}</ScreenTitle>
      {heroRecords.length === 0 ? (
        <EmptyState title={strings.records.emptyTitle} message={strings.records.emptyMessage}>
          <Button label={strings.heroes.browse} onPress={() => router.navigate('/heroes')} />
        </EmptyState>
      ) : (
        <View>
          <Text style={styles.completedCount}>
            {heroRecords.length}
            <Text style={styles.totalCount}>{strings.records.completed(HEROES.length)}</Text>
          </Text>
          {heroRecords.map(({ hero, record }) => (
            <HeroListItem
              key={hero.id}
              heroId={hero.id}
              name={hero.name}
              description={strings.common.dateAndLevel(formatIsoDate(record.date), record.rx)}
              score={formatScore(record, hero.scoreType, strings)}
              onPress={openHero}
            />
          ))}
        </View>
      )}
    </TabScrollView>
  );
}

const useStyles = createThemedStyles((colors) => ({
  completedCount: { color: colors.text, fontFamily: fonts.bold, fontSize: 64 },
  totalCount: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 24 },
}));

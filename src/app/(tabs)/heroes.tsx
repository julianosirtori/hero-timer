import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/EmptyState';
import { HeroListItem } from '@/components/HeroListItem';
import { IconButton } from '@/components/IconButton';
import { ScreenTitle } from '@/components/ScreenTitle';
import { SearchField } from '@/components/SearchField';
import { SegmentedControl, type SegmentOption } from '@/components/SegmentedControl';
import { centeredContent, SCREEN_PADDING } from '@/constants/theme';
import { getFormatLabel, HEROES, searchHeroes, type Hero } from '@/data/heroes';
import { formatScore } from '@/domain/format';
import { findRecord, groupByHero } from '@/domain/results';
import { strings } from '@/i18n/ptBR';
import { useAppState } from '@/state/store';

type HeroFilter = 'all' | 'done' | 'todo' | 'favorites';

const { filters, empty } = strings.heroes;
const filterOptions: SegmentOption<HeroFilter>[] = [
  { value: 'all', label: filters.all },
  { value: 'done', label: filters.done },
  { value: 'todo', label: filters.todo },
  { value: 'favorites', label: filters.favorites },
];

const openHero = (id: string) => router.push({ pathname: '/hero/[id]', params: { id } });

export default function HeroesScreen() {
  const insets = useSafeAreaInsets();
  const results = useAppState((state) => state.results);
  const favoriteIds = useAppState((state) => state.favoriteIds);
  const [query, setQuery] = useState('');
  const params = useLocalSearchParams<{ filter?: string }>();
  const filter = filterOptions.find(({ value }) => value === params.filter)?.value ?? 'all';

  const resultsByHero = useMemo(() => groupByHero(results), [results]);

  const visibleHeroes = useMemo(() => {
    const matchesFilter: Record<HeroFilter, (hero: Hero) => boolean> = {
      all: () => true,
      done: ({ id }) => resultsByHero.has(id),
      todo: ({ id }) => !resultsByHero.has(id),
      favorites: ({ id }) => favoriteIds.includes(id),
    };
    return searchHeroes(HEROES.filter(matchesFilter[filter]), query);
  }, [query, filter, resultsByHero, favoriteIds]);

  const getRecordLabel = ({ id, scoreType }: Hero) => {
    const record = findRecord(resultsByHero.get(id) ?? [], scoreType);
    return record && formatScore(record, scoreType);
  };

  const openRandomHero = () => {
    const randomIndex = Math.floor(Math.random() * visibleHeroes.length);
    openHero(visibleHeroes[randomIndex].id);
  };

  return (
    <View
      style={[
        styles.screen,
        { paddingTop: insets.top + 12, paddingLeft: insets.left, paddingRight: insets.right },
      ]}
    >
      <View style={styles.header}>
        <ScreenTitle
          action={
            visibleHeroes.length > 0 ? (
              <IconButton
                icon="shuffle"
                accessibilityLabel={strings.heroes.shuffle}
                onPress={openRandomHero}
              />
            ) : null
          }
        >
          {strings.tabs.heroes}
        </ScreenTitle>
        <SearchField value={query} onChange={setQuery} />
        <SegmentedControl
          options={filterOptions}
          value={filter}
          onChange={(value) => router.setParams({ filter: value })}
        />
      </View>
      <FlatList
        data={visibleHeroes}
        keyExtractor={({ id }) => id}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        initialNumToRender={14}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <HeroListItem
            heroId={item.id}
            name={item.name}
            description={getFormatLabel(item)}
            score={getRecordLabel(item)}
            onPress={openHero}
          />
        )}
        ListEmptyComponent={<EmptyState {...empty[query ? 'search' : filter]} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: { ...centeredContent, paddingHorizontal: SCREEN_PADDING, gap: 12 },
  list: { ...centeredContent, paddingHorizontal: SCREEN_PADDING, paddingBottom: 24 },
});

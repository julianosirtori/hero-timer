import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/EmptyState';
import { HeroFilterSheet } from '@/components/HeroFilterSheet';
import { HeroListItem } from '@/components/HeroListItem';
import { IconButton } from '@/components/IconButton';
import { ScreenTitle } from '@/components/ScreenTitle';
import { SearchField } from '@/components/SearchField';
import { SegmentedControl } from '@/components/SegmentedControl';
import { centeredContent, SCREEN_PADDING } from '@/constants/theme';
import { hasActiveFilters, matchesFilters, NO_FILTERS } from '@/data/heroFilters';
import { getFormatLabel, HEROES, searchHeroes, type Hero } from '@/data/heroes';
import { formatScore } from '@/domain/format';
import { findRecord, groupByHero } from '@/domain/results';
import { useColors } from '@/hooks/useColors';
import { useStrings } from '@/hooks/useStrings';
import { useAppState } from '@/state/store';

type HeroFilter = 'all' | 'done' | 'todo' | 'favorites';

const HERO_FILTERS: HeroFilter[] = ['all', 'done', 'todo', 'favorites'];

const openHero = (id: string) => router.push({ pathname: '/hero/[id]', params: { id } });

export default function HeroesScreen() {
  const strings = useStrings();
  const { filters, empty } = strings.heroes;
  const insets = useSafeAreaInsets();
  const results = useAppState((state) => state.results);
  const favoriteIds = useAppState((state) => state.favoriteIds);
  const [query, setQuery] = useState('');
  const colors = useColors();
  const [heroFilters, setHeroFilters] = useState(NO_FILTERS);
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);
  const isFiltering = hasActiveFilters(heroFilters);
  const params = useLocalSearchParams<{ filter?: string }>();
  const filter = HERO_FILTERS.find((value) => value === params.filter) ?? 'all';

  const resultsByHero = useMemo(() => groupByHero(results), [results]);

  const visibleHeroes = useMemo(() => {
    const matchesFilter: Record<HeroFilter, (hero: Hero) => boolean> = {
      all: () => true,
      done: ({ id }) => resultsByHero.has(id),
      todo: ({ id }) => !resultsByHero.has(id),
      favorites: ({ id }) => favoriteIds.includes(id),
    };
    const heroes = HEROES.filter(
      (hero) => matchesFilter[filter](hero) && matchesFilters(hero, heroFilters),
    );
    return searchHeroes(heroes, query);
  }, [query, filter, heroFilters, resultsByHero, favoriteIds]);

  const getRecordLabel = ({ id, scoreType }: Hero) => {
    const record = findRecord(resultsByHero.get(id) ?? [], scoreType);
    return record && formatScore(record, scoreType, strings);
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
            <View style={styles.actions}>
              {visibleHeroes.length > 0 ? (
                <IconButton
                  icon="shuffle"
                  accessibilityLabel={strings.heroes.shuffle}
                  onPress={openRandomHero}
                />
              ) : null}
              <IconButton
                icon={isFiltering ? 'funnel' : 'funnel-outline'}
                color={isFiltering ? colors.accentText : colors.text}
                accessibilityLabel={
                  isFiltering ? strings.heroes.filterButtonActive : strings.heroes.filterButton
                }
                onPress={() => setIsFilterSheetOpen(true)}
              />
            </View>
          }
        >
          {strings.tabs.heroes}
        </ScreenTitle>
        <SearchField value={query} onChange={setQuery} />
        <SegmentedControl
          options={HERO_FILTERS.map((value) => ({ value, label: filters[value] }))}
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
            description={getFormatLabel(item, strings)}
            score={getRecordLabel(item)}
            onPress={openHero}
          />
        )}
        ListEmptyComponent={<EmptyState {...empty[query || isFiltering ? 'search' : filter]} />}
      />
      {isFilterSheetOpen ? (
        <HeroFilterSheet
          filters={heroFilters}
          resultCount={visibleHeroes.length}
          onChange={setHeroFilters}
          onClose={() => setIsFilterSheetOpen(false)}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  actions: { flexDirection: 'row' },
  header: { ...centeredContent, paddingHorizontal: SCREEN_PADDING, gap: 12 },
  list: { ...centeredContent, paddingHorizontal: SCREEN_PADDING, paddingBottom: 24 },
});

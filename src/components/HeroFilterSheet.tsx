import { StyleSheet, Text, View } from 'react-native';

import { EQUIPMENT, getEquipment, type Equipment } from '@/data/equipment';
import type { Hero } from '@/data/heroes';
import type { ScoreType } from '@/domain/results';
import { createThemedStyles } from '@/hooks/useColors';
import { strings } from '@/i18n/ptBR';

import { Button } from './Button';
import { Chip } from './Chip';
import { SectionTitle } from './SectionTitle';
import { SegmentedControl, type SegmentOption } from './SegmentedControl';
import { Sheet } from './Sheet';

type FormatFilter = 'all' | ScoreType;
type TeamFilter = 'all' | 'solo' | 'team';

export type HeroFilters = {
  format: FormatFilter;
  team: TeamFilter;
  missingEquipment: Equipment[];
};

export const NO_FILTERS: HeroFilters = { format: 'all', team: 'all', missingEquipment: [] };

export const hasActiveFilters = ({ format, team, missingEquipment }: HeroFilters) =>
  format !== 'all' || team !== 'all' || missingEquipment.length > 0;

export const matchesFilters = (hero: Hero, { format, team, missingEquipment }: HeroFilters) =>
  (format === 'all' || hero.scoreType === format) &&
  (team === 'all' || hero.isTeamWorkout === (team === 'team')) &&
  !getEquipment(hero).some((equipment) => missingEquipment.includes(equipment));

const labels = strings.heroes;
const formatOptions: SegmentOption<FormatFilter>[] = [
  { value: 'all', label: labels.formats.all },
  { value: 'time', label: labels.formats.time },
  { value: 'rounds', label: labels.formats.rounds },
  { value: 'reps', label: labels.formats.reps },
];
const teamOptions: SegmentOption<TeamFilter>[] = [
  { value: 'all', label: labels.teams.all },
  { value: 'solo', label: labels.teams.solo },
  { value: 'team', label: labels.teams.team },
];

type HeroFilterSheetProps = {
  filters: HeroFilters;
  resultCount: number;
  onChange: (filters: HeroFilters) => void;
  onClose: () => void;
};

export function HeroFilterSheet({ filters, resultCount, onChange, onClose }: HeroFilterSheetProps) {
  const themedStyles = useThemedStyles();
  const { missingEquipment } = filters;

  const toggleEquipment = (equipment: Equipment) =>
    onChange({
      ...filters,
      missingEquipment: missingEquipment.includes(equipment)
        ? missingEquipment.filter((item) => item !== equipment)
        : [...missingEquipment, equipment],
    });

  return (
    <Sheet
      title={labels.filterTitle}
      onClose={onClose}
      footer={
        <>
          <Button
            variant="secondary"
            label={labels.clearFilters}
            disabled={!hasActiveFilters(filters)}
            style={styles.button}
            onPress={() => onChange(NO_FILTERS)}
          />
          <Button label={labels.showResults(resultCount)} style={styles.button} onPress={onClose} />
        </>
      }
    >
      <View style={styles.section}>
        <SectionTitle>{labels.missingEquipment}</SectionTitle>
        <Text style={themedStyles.hint}>{labels.missingEquipmentHint}</Text>
        <View style={styles.chips}>
          {EQUIPMENT.map((equipment) => (
            <Chip
              key={equipment}
              role="checkbox"
              label={labels.equipment[equipment]}
              isSelected={missingEquipment.includes(equipment)}
              onPress={() => toggleEquipment(equipment)}
            />
          ))}
        </View>
      </View>
      <View style={styles.section}>
        <SectionTitle>{labels.formatFilter}</SectionTitle>
        <SegmentedControl
          options={formatOptions}
          value={filters.format}
          onChange={(format) => onChange({ ...filters, format })}
        />
      </View>
      <View style={styles.section}>
        <SectionTitle>{labels.teamFilter}</SectionTitle>
        <SegmentedControl
          options={teamOptions}
          value={filters.team}
          onChange={(team) => onChange({ ...filters, team })}
        />
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  section: { gap: 12 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  button: { flex: 1 },
});

const useThemedStyles = createThemedStyles((colors) => ({
  hint: { color: colors.textMuted, fontSize: 16, lineHeight: 23 },
}));

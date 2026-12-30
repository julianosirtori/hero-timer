import { StyleSheet, Text, View } from 'react-native';

import { EQUIPMENT, type Equipment } from '@/data/equipment';
import {
  hasActiveFilters,
  NO_FILTERS,
  type FormatFilter,
  type HeroFilters,
  type TeamFilter,
} from '@/data/heroFilters';
import { createThemedStyles } from '@/hooks/useColors';
import { useStrings } from '@/hooks/useStrings';

import { Button } from './Button';
import { Chip } from './Chip';
import { SectionTitle } from './SectionTitle';
import { SegmentedControl } from './SegmentedControl';
import { Sheet } from './Sheet';

const FORMATS: FormatFilter[] = ['all', 'time', 'rounds', 'reps'];
const TEAMS: TeamFilter[] = ['all', 'solo', 'team'];

type HeroFilterSheetProps = {
  filters: HeroFilters;
  resultCount: number;
  onChange: (filters: HeroFilters) => void;
  onClose: () => void;
};

export function HeroFilterSheet({ filters, resultCount, onChange, onClose }: HeroFilterSheetProps) {
  const labels = useStrings().heroes;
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
          options={FORMATS.map((value) => ({ value, label: labels.formats[value] }))}
          value={filters.format}
          onChange={(format) => onChange({ ...filters, format })}
        />
      </View>
      <View style={styles.section}>
        <SectionTitle>{labels.teamFilter}</SectionTitle>
        <SegmentedControl
          options={TEAMS.map((value) => ({ value, label: labels.teams[value] }))}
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

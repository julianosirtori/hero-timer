import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';
import type { Hero } from '@/data/heroes';
import { renderLoads } from '@/domain/loads';
import { useAppState } from '@/state/store';

export function MovementList({ hero }: { hero: Hero }) {
  const weightUnit = useAppState((state) => state.settings.weightUnit);
  return (
    <View style={styles.container}>
      {hero.movements.map(({ text, isNested, isHeading }, index) => (
        // Movements repeat within a workout and never reorder, so the index is the only stable key.
        <Text
          key={index}
          style={[styles.movement, isNested && styles.nested, isHeading && styles.heading]}
        >
          {renderLoads(text, weightUnit)}
        </Text>
      ))}
      {hero.note ? <Text style={styles.note}>{renderLoads(hero.note, weightUnit)}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 7 },
  movement: { color: colors.white, fontSize: 18, lineHeight: 25 },
  nested: { paddingLeft: 18 },
  heading: { fontWeight: '700', marginTop: 4 },
  note: { color: colors.white, fontSize: 16, lineHeight: 23, marginTop: 8 },
});

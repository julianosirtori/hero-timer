import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Hero } from '@/data/heroes';
import { renderLoads } from '@/domain/loads';
import { useColors } from '@/hooks/useColors';
import { useStrings } from '@/hooks/useStrings';
import { translateWorkoutText } from '@/i18n/workoutText';
import { useAppState } from '@/state/store';

type MovementListProps = {
  hero: Hero;
  color?: string;
  /** With `onToggle`, each movement can be checked off. Holds movement indexes. */
  doneIndexes?: number[];
  onToggle?: (index: number) => void;
};

export function MovementList({ hero, color, doneIndexes = [], onToggle }: MovementListProps) {
  const colors = useColors();
  const weightUnit = useAppState((state) => state.settings.weightUnit);
  const strings = useStrings();
  const render = (text: string) =>
    renderLoads(translateWorkoutText(text, strings.language), weightUnit, strings.heroes.inches);
  const textColor = color ?? colors.text;
  return (
    <View style={styles.container}>
      {hero.movements.map(({ text, isNested, isHeading }, index) => {
        const isDone = doneIndexes.includes(index);
        const movement = (
          <Text
            style={[
              styles.movement,
              { color: textColor },
              isNested && !onToggle && styles.nested,
              isHeading && styles.heading,
              isDone && styles.done,
            ]}
          >
            {render(text)}
          </Text>
        );
        // Movements repeat within a workout and never reorder, so the index is the only stable key.
        if (!onToggle || isHeading) return <View key={index}>{movement}</View>;
        return (
          <Pressable
            key={index}
            accessibilityRole="checkbox"
            aria-checked={isDone}
            onPress={() => onToggle(index)}
            style={[styles.checkRow, isNested && styles.nested]}
          >
            <Ionicons
              name={isDone ? 'checkmark-circle' : 'ellipse-outline'}
              size={24}
              color={textColor}
            />
            {movement}
          </Pressable>
        );
      })}
      {hero.note ? (
        <Text style={[styles.note, { color: textColor }]}>{render(hero.note)}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 7 },
  movement: { fontSize: 18, lineHeight: 25, flexShrink: 1 },
  nested: { paddingLeft: 18 },
  heading: { fontWeight: '700', marginTop: 4 },
  done: { textDecorationLine: 'line-through', opacity: 0.6 },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44 },
  note: { fontSize: 16, lineHeight: 23, marginTop: 8 },
});

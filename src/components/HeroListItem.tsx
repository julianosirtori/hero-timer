import Ionicons from '@expo/vector-icons/Ionicons';
import { memo } from 'react';
import { Pressable, Text, View } from 'react-native';

import { fonts } from '@/constants/theme';
import { createThemedStyles, useColors } from '@/hooks/useColors';

type HeroListItemProps = {
  heroId: string;
  name: string;
  description: string;
  score: string | null;
  onPress: (heroId: string) => void;
};

export const HeroListItem = memo(function HeroListItem({
  heroId,
  name,
  description,
  score,
  onPress,
}: HeroListItemProps) {
  const colors = useColors();
  const styles = useStyles();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => onPress(heroId)}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      <View style={styles.texts}>
        <Text style={styles.name}>{name}</Text>
        <Text numberOfLines={1} style={styles.description}>
          {description}
        </Text>
      </View>
      {score ? <Text style={styles.score}>{score}</Text> : null}
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </Pressable>
  );
});

const useStyles = createThemedStyles((colors) => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 68,
  },
  pressed: { opacity: 0.6 },
  texts: { flex: 1 },
  name: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 23 },
  description: { color: colors.textMuted, fontSize: 15 },
  score: { color: colors.text, fontFamily: fonts.bold, fontSize: 26 },
}));

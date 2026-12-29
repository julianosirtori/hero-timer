import { StyleSheet, Text, View } from 'react-native';

import { fonts } from '@/constants/theme';

/** Character widths relative to the font size. */
const DIGIT_WIDTH = 0.5;
const COLON_WIDTH = 0.24;
const MIN_WIDTH = 1.24;
const LINE_HEIGHT = 1.1;

const getCharacterWidth = (character: string) => (character === ':' ? COLON_WIDTH : DIGIT_WIDTH);

function getFittingFontSize(value: string, maxWidth: number, maxFontSize: number): number {
  const relativeWidth = [...value].reduce(
    (total, character) => total + getCharacterWidth(character),
    0,
  );
  return Math.floor(Math.min(maxWidth / Math.max(relativeWidth, MIN_WIDTH), maxFontSize));
}

type ClockDigitsProps = { value: string; maxWidth: number; maxFontSize: number; color: string };

/** Fixed-width digits, as large as the space allows, so the clock never shifts while running. */
export function ClockDigits({ value, maxWidth, maxFontSize, color }: ClockDigitsProps) {
  const fontSize = getFittingFontSize(value, maxWidth, maxFontSize);
  return (
    <View accessible accessibilityRole="timer" accessibilityLabel={value} style={styles.container}>
      {[...value].map((character, index) => (
        <Text
          key={value.length - index}
          allowFontScaling={false}
          style={[
            styles.character,
            {
              color,
              fontSize,
              lineHeight: fontSize * LINE_HEIGHT,
              width: fontSize * getCharacterWidth(character),
            },
          ]}
        >
          {character}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'center' },
  character: { fontFamily: fonts.bold, textAlign: 'center' },
});

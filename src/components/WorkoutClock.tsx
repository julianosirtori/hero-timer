import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { fonts } from '@/constants/theme';
import { formatDuration } from '@/domain/format';
import type { TimerConfig, TimerState } from '@/domain/timer';
import { useStrings } from '@/hooks/useStrings';
import type { TimerStatus } from '@/hooks/useWorkoutTimer';
import type { Strings } from '@/i18n/translations';

import { ClockDigits } from './ClockDigits';

type WorkoutClockProps = {
  config: TimerConfig;
  status: TimerStatus;
  timerState: TimerState;
  roundMarks: number[];
  targetRounds: number | null;
  maxWidth: number;
  maxFontSize: number;
  color: string;
  style?: StyleProp<ViewStyle>;
};

/** The clock with the current phase above it and the rounds below. */
export function WorkoutClock({
  config,
  status,
  timerState,
  roundMarks,
  targetRounds,
  maxWidth,
  maxFontSize,
  color,
  style,
}: WorkoutClockProps) {
  const labels = useStrings().workout;
  const isInTimedRound =
    (config.mode === 'emom' || config.mode === 'interval') &&
    (status === 'running' || status === 'paused') &&
    timerState.phase !== 'countdown';
  return (
    <View style={[styles.container, style]}>
      <Text accessibilityLiveRegion="polite" style={[styles.phase, { color }]}>
        {getPhaseLabel(status, timerState, config, labels)}
      </Text>
      <ClockDigits
        value={getClockValue(status, timerState, config)}
        maxWidth={maxWidth}
        maxFontSize={maxFontSize}
        color={color}
      />
      <Text style={[styles.rounds, { color }]}>
        {isInTimedRound
          ? labels.roundOf(timerState.round, config.rounds)
          : getRoundMarksLabel(roundMarks, targetRounds, labels)}
      </Text>
    </View>
  );
}

function getPhaseLabel(
  status: TimerStatus,
  { phase }: TimerState,
  config: TimerConfig,
  labels: Strings['workout'],
): string {
  // A blank line keeps the clock still when the label appears.
  if (status === 'idle') return ' ';
  if (status === 'paused') return labels.paused;
  if (status === 'finished') return labels.finalTime;
  if (phase === 'countdown') return labels.prepare;
  if (config.mode !== 'interval') return ' ';
  return phase === 'rest' ? labels.rest : labels.work;
}

function getClockValue(status: TimerStatus, timerState: TimerState, config: TimerConfig): string {
  if (status === 'idle') return formatDuration(getInitialSeconds(config));
  if (status === 'finished') return formatDuration(timerState.workMs / 1000);
  if (timerState.phase === 'countdown') return String(timerState.displaySeconds);
  return formatDuration(timerState.displaySeconds);
}

function getInitialSeconds(config: TimerConfig): number {
  switch (config.mode) {
    case 'forTime':
      return 0;
    case 'amrap':
      return config.duration;
    case 'emom':
      return config.interval;
    case 'interval':
      return config.work;
  }
}

function getRoundMarksLabel(
  roundMarks: number[],
  targetRounds: number | null,
  labels: Strings['workout'],
): string {
  const lastMark = roundMarks.at(-1);
  // A blank line keeps the layout still when the first round is marked.
  if (lastMark === undefined) return ' ';
  const lastSplitMs = lastMark - (roundMarks.at(-2) ?? 0);
  return labels.roundsMarked(roundMarks.length, targetRounds, formatDuration(lastSplitMs / 1000));
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', paddingVertical: 8 },
  phase: { fontFamily: fonts.semiBold, fontSize: 28 },
  rounds: { fontFamily: fonts.semiBold, fontSize: 24, textAlign: 'center' },
});

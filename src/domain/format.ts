import type { Strings } from '@/i18n/translations';

import type { ResultScore, ScoreType } from './results';
import type { TimerConfig } from './timer';

const padTwo = (value: number) => String(value).padStart(2, '0');

/** Formats seconds as m:ss, or h:mm:ss from one hour on. */
export function formatDuration(totalSeconds: number): string {
  const wholeSeconds = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(wholeSeconds / 3600);
  const minutes = Math.floor((wholeSeconds % 3600) / 60);
  const seconds = padTwo(wholeSeconds % 60);
  return hours > 0 ? `${hours}:${padTwo(minutes)}:${seconds}` : `${minutes}:${seconds}`;
}

export function formatScore(score: ResultScore, scoreType: ScoreType, strings: Strings): string {
  const { time = 0, rounds = 0, reps = 0 } = score;
  switch (scoreType) {
    case 'time':
      return formatDuration(time);
    case 'rounds':
      return reps > 0 ? `${rounds} + ${reps}` : strings.results.roundsScore(rounds);
    case 'reps':
      return strings.results.repsScore(reps);
  }
}

export function formatTimerConfig(config: TimerConfig, strings: Strings): string {
  const { modes, cappedForTime, emomMinutes, everyInterval, workAndRest } = strings.timer;
  switch (config.mode) {
    case 'forTime':
      return config.timeCap ? cappedForTime(formatDuration(config.timeCap)) : modes.forTime;
    case 'amrap':
      return `${modes.amrap} ${formatDuration(config.duration)}`;
    case 'emom':
      return config.interval === 60
        ? emomMinutes(config.rounds)
        : everyInterval(formatDuration(config.interval), config.rounds);
    case 'interval':
      return workAndRest(config.rounds, formatDuration(config.work), formatDuration(config.rest));
  }
}

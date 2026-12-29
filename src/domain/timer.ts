/** Timer engine: pure functions, no React. Everything is derived from the elapsed time. */

export type TimerConfig =
  | { mode: 'forTime'; timeCap: number | null }
  | { mode: 'amrap'; duration: number }
  | { mode: 'emom'; interval: number; rounds: number }
  | { mode: 'interval'; work: number; rest: number; rounds: number };

export type TimerMode = TimerConfig['mode'];

export type Segment = {
  kind: 'work' | 'rest';
  /** Seconds; null means open-ended. */
  duration: number | null;
  countsUp: boolean;
  round: number;
};

export type TimerState = {
  phase: 'countdown' | 'work' | 'rest' | 'done';
  /** -1 while preparing, then the segment index, and `segments.length` once done. */
  segmentIndex: number;
  /** Whole seconds shown on the clock. */
  displaySeconds: number;
  /** Whole seconds left in the segment; null when open-ended. */
  remainingSeconds: number | null;
  round: number;
  /** Milliseconds since "go", excluding the countdown. */
  workMs: number;
  /** Progress of the current segment, from 0 to 1; null when open-ended. */
  progress: number | null;
};

export type TimerConfigByMode = { [Mode in TimerMode]: Extract<TimerConfig, { mode: Mode }> };

export const TIMER_MODES: TimerMode[] = ['forTime', 'amrap', 'emom', 'interval'];

const FINAL_COUNTDOWN_SECONDS = 3;

export function buildSegments(config: TimerConfig): Segment[] {
  switch (config.mode) {
    case 'forTime':
      return [{ kind: 'work', duration: config.timeCap, countsUp: true, round: 1 }];
    case 'amrap':
      return [{ kind: 'work', duration: config.duration, countsUp: false, round: 1 }];
    case 'emom':
      return Array.from({ length: config.rounds }, (_, index) => ({
        kind: 'work',
        duration: config.interval,
        countsUp: false,
        round: index + 1,
      }));
    case 'interval':
      return buildIntervalSegments(config);
  }
}

function buildIntervalSegments({ work, rest, rounds }: TimerConfigByMode['interval']): Segment[] {
  const segments: Segment[] = [];
  for (let round = 1; round <= rounds; round++) {
    segments.push({ kind: 'work', duration: work, countsUp: false, round });
    const isLastRound = round === rounds;
    if (rest > 0 && !isLastRound) {
      segments.push({ kind: 'rest', duration: rest, countsUp: false, round });
    }
  }
  return segments;
}

/** Total seconds, excluding the countdown; null when open-ended. */
export function getTotalDuration(config: TimerConfig): number | null {
  return buildSegments(config).reduce<number | null>(
    (total, { duration }) => (total === null || duration === null ? null : total + duration),
    0,
  );
}

export function getTimerState(
  segments: Segment[],
  elapsedMs: number,
  countdownSeconds: number,
): TimerState {
  const countdownMs = countdownSeconds * 1000;
  if (elapsedMs < countdownMs) {
    const secondsLeft = Math.ceil((countdownMs - elapsedMs) / 1000);
    return {
      phase: 'countdown',
      segmentIndex: -1,
      displaySeconds: secondsLeft,
      remainingSeconds: secondsLeft,
      round: 1,
      workMs: 0,
      progress: elapsedMs / countdownMs,
    };
  }

  const workMs = elapsedMs - countdownMs;
  let segmentStartMs = 0;
  for (const [segmentIndex, segment] of segments.entries()) {
    const durationMs = segment.duration === null ? Infinity : segment.duration * 1000;
    const segmentElapsedMs = workMs - segmentStartMs;
    if (segmentElapsedMs < durationMs) {
      const remainingSeconds =
        segment.duration === null ? null : Math.ceil((durationMs - segmentElapsedMs) / 1000);
      return {
        phase: segment.kind,
        segmentIndex,
        displaySeconds:
          segment.countsUp || remainingSeconds === null
            ? Math.floor(segmentElapsedMs / 1000)
            : remainingSeconds,
        remainingSeconds,
        round: segment.round,
        workMs,
        progress: segment.duration === null ? null : segmentElapsedMs / durationMs,
      };
    }
    segmentStartMs += durationMs;
  }

  const lastSegment = segments[segments.length - 1];
  return {
    phase: 'done',
    segmentIndex: segments.length,
    displaySeconds: lastSegment.countsUp ? segmentStartMs / 1000 : 0,
    remainingSeconds: 0,
    round: lastSegment.round,
    workMs: segmentStartMs,
    progress: 1,
  };
}

export type TimerCue = 'tick' | 'go' | 'end';

/** Which cue, if any, to play when the timer moves from one state to the next. */
export function getCue(previous: TimerState | null, next: TimerState): TimerCue | null {
  if (previous && previous.segmentIndex !== next.segmentIndex) {
    return next.phase === 'done' ? 'end' : 'go';
  }
  const secondChanged = previous?.remainingSeconds !== next.remainingSeconds;
  const isFinalCountdown =
    next.phase !== 'done' &&
    next.remainingSeconds !== null &&
    next.remainingSeconds <= FINAL_COUNTDOWN_SECONDS;
  return secondChanged && isFinalCountdown ? 'tick' : null;
}

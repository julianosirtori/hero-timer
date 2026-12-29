import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import {
  buildSegments,
  getCue,
  getTimerState,
  type TimerConfig,
  type TimerState,
} from '@/domain/timer';
import { playCue, prepareCues } from '@/services/cuePlayer';

const REFRESH_INTERVAL_MS = 50;

export type TimerStatus = 'idle' | 'running' | 'paused' | 'finished';

/**
 * Drives a workout timer. Time comes from the system clock, not from counting ticks,
 * so it stays accurate when the app goes to the background and returns.
 */
export function useWorkoutTimer(config: TimerConfig, countdownSeconds: number) {
  const segments = useMemo(() => buildSegments(config), [config]);
  const [status, setStatus] = useState<TimerStatus>('idle');
  const [timerState, setTimerState] = useState<TimerState>(() => getTimerState(segments, 0, 0));
  /** Workout time, in ms, at which each round was marked. */
  const [roundMarks, setRoundMarks] = useState<number[]>([]);

  const resumedAtRef = useRef(0);
  const elapsedBeforePauseRef = useRef(0);
  const previousStateRef = useRef<TimerState | null>(null);

  const getElapsedMs = useCallback(
    () => elapsedBeforePauseRef.current + Date.now() - resumedAtRef.current,
    [],
  );

  const refresh = useCallback(() => {
    const nextState = getTimerState(segments, getElapsedMs(), countdownSeconds);
    const cue = getCue(previousStateRef.current, nextState);
    if (cue) playCue(cue);
    previousStateRef.current = nextState;
    setTimerState(nextState);
    if (nextState.phase === 'done') setStatus('finished');
    return nextState;
  }, [segments, countdownSeconds, getElapsedMs]);

  useEffect(prepareCues, []);

  useEffect(() => {
    if (status !== 'running') return;
    const intervalId = setInterval(refresh, REFRESH_INTERVAL_MS);
    return () => clearInterval(intervalId);
  }, [status, refresh]);

  const start = () => {
    elapsedBeforePauseRef.current = 0;
    previousStateRef.current = null;
    resumedAtRef.current = Date.now();
    setRoundMarks([]);
    if (countdownSeconds === 0) playCue('go');
    refresh();
    setStatus('running');
  };

  const pause = () => {
    if (refresh().phase === 'done') return;
    elapsedBeforePauseRef.current = getElapsedMs();
    setStatus('paused');
  };

  const resume = () => {
    resumedAtRef.current = Date.now();
    setStatus('running');
  };

  const finish = () => {
    if (refresh().phase === 'done') return;
    playCue('end');
    setStatus('finished');
  };

  const reset = () => {
    setRoundMarks([]);
    setTimerState(getTimerState(segments, 0, 0));
    setStatus('idle');
  };

  const markRound = () => {
    const { workMs } = refresh();
    setRoundMarks((marks) => [...marks, workMs]);
  };

  return { status, timerState, roundMarks, start, pause, resume, finish, reset, markRound };
}

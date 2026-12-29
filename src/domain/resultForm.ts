import { strings } from '@/i18n/ptBR';

import { formatIsoDate, parseDisplayDate, toIsoDate } from './dates';
import type { Result, ResultScore, ScoreType } from './results';

/** Raw text of the result form, exactly as typed. */
export type ResultFormValues = {
  hours: string;
  minutes: string;
  seconds: string;
  rounds: string;
  reps: string;
  date: string;
  notes: string;
  rx: boolean;
};

export type ResultFormOutput = ResultScore & Pick<Result, 'date' | 'notes' | 'rx'>;

type ValidationResult = { ok: true; value: ResultFormOutput } | { ok: false; error: string };

const toText = (value: number | undefined) => (value === undefined ? '' : String(value));

export function createFormValues(initial: Partial<Result>): ResultFormValues {
  const { time, rounds, reps } = initial;
  const hours = time === undefined ? 0 : Math.floor(time / 3600);
  return {
    hours: hours > 0 ? String(hours) : '',
    minutes: time === undefined ? '' : String(Math.floor((time % 3600) / 60)),
    seconds: time === undefined ? '' : String(time % 60).padStart(2, '0'),
    rounds: toText(rounds),
    reps: toText(reps),
    date: formatIsoDate(initial.date ?? toIsoDate(new Date())),
    notes: initial.notes ?? '',
    rx: initial.rx ?? true,
  };
}

function parseScore(values: ResultFormValues, scoreType: ScoreType): ResultScore {
  switch (scoreType) {
    case 'time':
      return {
        time: Number(values.hours) * 3600 + Number(values.minutes) * 60 + Number(values.seconds),
      };
    case 'rounds':
      return { rounds: Number(values.rounds), reps: Number(values.reps) };
    case 'reps':
      return { reps: Number(values.reps) };
  }
}

export function validateResultForm(
  values: ResultFormValues,
  scoreType: ScoreType,
): ValidationResult {
  // Without hours, "75 minutes" is a valid way to type 1:15:00.
  const hasInvalidTime =
    Number(values.seconds) > 59 || (values.hours !== '' && Number(values.minutes) > 59);
  if (scoreType === 'time' && hasInvalidTime)
    return { ok: false, error: strings.results.invalidTime };

  const score = parseScore(values, scoreType);
  const isEmptyScore = Object.values(score).every((amount) => amount === 0);
  if (isEmptyScore) return { ok: false, error: strings.results.missingScore[scoreType] };

  const date = parseDisplayDate(values.date);
  if (!date) return { ok: false, error: strings.results.invalidDate };

  return { ok: true, value: { ...score, date, notes: values.notes.trim(), rx: values.rx } };
}

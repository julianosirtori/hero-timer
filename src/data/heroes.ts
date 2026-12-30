import type { ScoreType } from '@/domain/results';
import type { TimerConfig } from '@/domain/timer';
import { strings } from '@/i18n/ptBR';

import { HERO_WORKOUTS_SOURCE } from './heroWorkoutsSource';

export type MovementLine = { text: string; isNested: boolean; isHeading: boolean };

type WorkoutFormat = {
  formatLabel: string;
  scoreType: ScoreType;
  timerConfig: TimerConfig;
  /** Prescribed rounds, when the workout has a fixed number of them. */
  targetRounds: number | null;
};

export type Hero = WorkoutFormat & {
  /** Format as written in the source, such as R5. */
  formatCode: string;
  id: string;
  name: string;
  movements: MovementLine[];
  note: string | null;
  isTeamWorkout: boolean;
  hasLoads: boolean;
};

/** Lowercase, accent-free and hyphenated. Used for ids and for search. */
export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function parseFormat(code: string): WorkoutFormat {
  const labels = strings.heroes;
  const forTime = {
    scoreType: 'time',
    timerConfig: { mode: 'forTime', timeCap: null },
  } as const;
  if (code === 'FT') return { ...forTime, formatLabel: labels.forTime, targetRounds: null };

  const value = code.slice(1);
  const amount = Number(value);
  switch (code[0]) {
    case 'R':
      return { ...forTime, formatLabel: labels.roundsForTime(amount), targetRounds: amount };
    case 'L':
      return {
        ...forTime,
        formatLabel: labels.repsForTime(value),
        targetRounds: value.split('-').length,
      };
    case 'A':
      return {
        formatLabel: labels.amrap(amount),
        scoreType: 'rounds',
        timerConfig: { mode: 'amrap', duration: amount * 60 },
        targetRounds: null,
      };
    case 'C':
      return {
        formatLabel: labels.clock(amount),
        scoreType: 'reps',
        timerConfig: { mode: 'amrap', duration: amount * 60 },
        targetRounds: null,
      };
    case 'I': {
      const [work, rest, rounds] = value.split('/').map(Number);
      return {
        formatLabel: labels.intervals(rounds, work / 60, rest / 60),
        scoreType: 'reps',
        timerConfig: { mode: 'interval', work, rest, rounds },
        targetRounds: null,
      };
    }
    default:
      throw new Error(`Unknown workout format: ${code}`);
  }
}

export function parseMovement(source: string): MovementLine {
  const trimmed = source.trim();
  const isNested = trimmed.startsWith('>');
  const text = isNested ? trimmed.slice(1) : trimmed;
  return { text, isNested, isHeading: text.endsWith(':') };
}

function parseHero(row: string): Hero {
  const [name, formatCode, movements, notes = ''] = row.split(' | ').map((column) => column.trim());
  const note = notes
    .replace('@v', strings.heroes.optionalVest)
    .replace('@V', strings.heroes.requiredVest)
    .replace('@p', '')
    .trim();
  return {
    ...parseFormat(formatCode),
    formatCode,
    id: slugify(name),
    name,
    movements: movements.split(';').map(parseMovement),
    note: note || null,
    isTeamWorkout: notes.includes('@p'),
    hasLoads: /\{[\dk]/.test(movements + notes),
  };
}

export const HEROES: Hero[] = HERO_WORKOUTS_SOURCE.trim().split('\n').map(parseHero);

const heroesById = new Map(HEROES.map((hero) => [hero.id, hero]));

export function findHero(id: string | undefined): Hero | undefined {
  return id === undefined ? undefined : heroesById.get(id);
}

export function getFormatLabel({ formatLabel, isTeamWorkout }: Hero): string {
  return isTeamWorkout ? strings.heroes.withTeam(formatLabel) : formatLabel;
}

const searchIndex = new Map(
  HEROES.map((hero) => [
    hero.id,
    slugify([hero.name, hero.formatLabel, ...hero.movements.map(({ text }) => text)].join(' ')),
  ]),
);

/** Matches names and movements. Names starting with the query come first. */
export function searchHeroes(heroes: Hero[], query: string): Hero[] {
  const slug = slugify(query);
  if (!slug) return heroes;
  const matches = heroes.filter((hero) => searchIndex.get(hero.id)?.includes(slug));
  const startsWithQuery = (hero: Hero) => Number(hero.id.startsWith(slug));
  return matches.sort((a, b) => startsWithQuery(b) - startsWithQuery(a));
}

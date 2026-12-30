import type { ScoreType } from '@/domain/results';
import type { TimerConfig } from '@/domain/timer';
import { TRANSLATIONS, type Strings } from '@/i18n/translations';
import { translateWorkoutText } from '@/i18n/workoutText';

import { HERO_WORKOUTS_SOURCE } from './heroWorkoutsSource';

const OPTIONAL_VEST = 'Optional: vest {20}.';
const REQUIRED_VEST = 'Wear a vest {20}.';

export type MovementLine = { text: string; isNested: boolean; isHeading: boolean };

type WorkoutFormat = {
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
  const forTime = {
    scoreType: 'time',
    timerConfig: { mode: 'forTime', timeCap: null },
  } as const;
  if (code === 'FT') return { ...forTime, targetRounds: null };

  const value = code.slice(1);
  const amount = Number(value);
  switch (code[0]) {
    case 'R':
      return { ...forTime, targetRounds: amount };
    case 'L':
      return { ...forTime, targetRounds: value.split('-').length };
    case 'A':
      return {
        scoreType: 'rounds',
        timerConfig: { mode: 'amrap', duration: amount * 60 },
        targetRounds: null,
      };
    case 'C':
      return {
        scoreType: 'reps',
        timerConfig: { mode: 'amrap', duration: amount * 60 },
        targetRounds: null,
      };
    case 'I': {
      const [work, rest, rounds] = value.split('/').map(Number);
      return {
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
    .replace('@v', OPTIONAL_VEST)
    .replace('@V', REQUIRED_VEST)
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

function getSoloFormatLabel(formatCode: string, labels: Strings['heroes']): string {
  if (formatCode === 'FT') return labels.forTime;
  const value = formatCode.slice(1);
  switch (formatCode[0]) {
    case 'R':
      return labels.roundsForTime(Number(value));
    case 'L':
      return labels.repsForTime(value);
    case 'A':
      return labels.amrap(Number(value));
    case 'C':
      return labels.clock(Number(value));
    case 'I': {
      const [work, rest, rounds] = value.split('/').map(Number);
      return labels.intervals(rounds, work / 60, rest / 60);
    }
    default:
      throw new Error(`Unknown workout format: ${formatCode}`);
  }
}

export function getFormatLabel({ formatCode, isTeamWorkout }: Hero, strings: Strings): string {
  const label = getSoloFormatLabel(formatCode, strings.heroes);
  return isTeamWorkout ? strings.heroes.withTeam(label) : label;
}

let searchIndex: Map<string, string> | null = null;

/** Covers every language, so "run" and "corrida" both work. Built on the first search. */
function getSearchIndex(): Map<string, string> {
  searchIndex ??= new Map(
    HEROES.map((hero) => {
      const translations = Object.values(TRANSLATIONS).flatMap((strings) => [
        getFormatLabel(hero, strings),
        ...hero.movements.map(({ text }) => translateWorkoutText(text, strings.language)),
      ]);
      return [hero.id, slugify([hero.name, ...translations].join(' '))];
    }),
  );
  return searchIndex;
}

/** Matches names and movements. Names starting with the query come first. */
export function searchHeroes(heroes: Hero[], query: string): Hero[] {
  const slug = slugify(query);
  if (!slug) return heroes;
  const matches = heroes.filter((hero) => getSearchIndex().get(hero.id)?.includes(slug));
  const startsWithQuery = (hero: Hero) => Number(hero.id.startsWith(slug));
  return matches.sort((a, b) => startsWithQuery(b) - startsWithQuery(a));
}

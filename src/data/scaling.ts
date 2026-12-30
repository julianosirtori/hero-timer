import { strings } from '@/i18n/ptBR';

import { parseFormat, parseMovement, type Hero } from './heroes';

export type Level = 'rx' | 'intermediate' | 'beginner';
type ScaledLevel = Exclude<Level, 'rx'>;

const LOAD_FACTOR: Record<ScaledLevel, number> = { intermediate: 0.75, beginner: 0.5 };
const MAX_BOX_INCHES: Record<ScaledLevel, number> = { intermediate: 24, beginner: 20 };
const KETTLEBELL_POOD: Record<ScaledLevel, Record<string, string>> = {
  intermediate: { '2': '1.5', '1.5': '1' },
  beginner: { '2': '1', '1.5': '0.75' },
};
const BODY_WEIGHT_SHARE: Record<ScaledLevel, Record<string, string>> = {
  intermediate: { '1,5x o': 'o', '': '3/4 do', '3/4 do': 'metade do' },
  beginner: { '1,5x o': '3/4 do', '': 'metade do', '3/4 do': '1/3 do' },
};

type Substitution = { pattern: RegExp } & Record<ScaledLevel, string | null>;

/** The first match wins. "{s}" is the plural of the original movement; null keeps the movement. */
const SUBSTITUTIONS: Substitution[] = [
  {
    pattern: /burpee (?:bar )?muscle-up(s?)/gi,
    intermediate: 'burpee pull-up{s}',
    beginner: 'burpee{s}',
  },
  {
    pattern: /(?:(?:ring|bar) )?muscle-up(s?)/gi,
    intermediate: 'pull-up{s}',
    beginner: 'ring row{s}',
  },
  {
    pattern: /(?:strict )?burpee (?:chest-to-bar )?pull-up(s?)/gi,
    intermediate: 'burpee pull-up{s}',
    beginner: 'burpee{s}',
  },
  {
    pattern:
      /(?:(?:freestanding|parallette|deficit|ring|strict) )?(?:handstand push-up(s?)(?: nos dumbbells)?|\bHSPU\b)/gi,
    intermediate: 'pike push-up{s}',
    beginner: 'incline push-up{s}',
  },
  {
    pattern:
      /(?:\b(?:L|strict|chest-to-bar) )?pull-up(s?)(?: com (?:carga|kettlebell|dumbbell) \{[^}]+\})?/gi,
    intermediate: 'pull-up{s}',
    beginner: 'ring row{s}',
  },
  {
    pattern: /(?:(?:legless|L-sit) )?rope climb(s?)(?:, saindo sentado)?/gi,
    intermediate: 'rope climb{s}',
    beginner: 'rope pull{s}, do chão até ficar em pé',
  },
  { pattern: /triple-under(s?)/gi, intermediate: 'double-under{s}', beginner: 'single-under{s}' },
  { pattern: /double-under(s?)/gi, intermediate: 'single-under{s}', beginner: 'single-under{s}' },
  {
    pattern: /(?:toes-to-bar|toes-through-rings|knees-to-elbows)()/gi,
    intermediate: 'hanging knee raises',
    beginner: 'sit-ups',
  },
  { pattern: /GHD sit-up(s?)/gi, intermediate: 'sit-up{s}', beginner: 'sit-up{s}' },
  {
    pattern: /(?:(?:strict|ring) )+dip(s?)/gi,
    intermediate: 'bench dip{s}',
    beginner: 'bench dip{s}',
  },
  {
    pattern: /ring push-up(s?)/gi,
    intermediate: 'push-up{s}',
    beginner: 'push-up{s} com os joelhos no chão',
  },
  {
    pattern: /(?:hand-release )?push-up(s?)/gi,
    intermediate: null,
    beginner: 'push-up{s} com os joelhos no chão',
  },
  { pattern: /pistol(s?)/gi, intermediate: 'pistol{s} com apoio', beginner: 'air squat{s}' },
  { pattern: /wall climb(s?)/gi, intermediate: null, beginner: 'inchworm{s}' },
  { pattern: /box jump-over(s?)/gi, intermediate: null, beginner: 'box step-over{s}' },
  { pattern: /box jump(s?)/gi, intermediate: null, beginner: 'box step-up{s}' },
  {
    pattern: /descidas lentas nas argolas, saindo invertido()/gi,
    intermediate: 'ring rows',
    beginner: 'ring rows',
  },
];

/** Workouts with a well-known scaled version, in the format of the workout source. */
const CURATED: Record<string, Record<ScaledLevel, string>> = {
  murph: {
    intermediate:
      'Corrida 1 milha; 20 rounds:; >5 pull-ups; >10 push-ups; >15 air squats; Corrida 1 milha',
    beginner:
      'Corrida 800 m; 10 rounds:; >5 ring rows; >10 push-ups com os joelhos no chão; >15 air squats; Corrida 800 m',
  },
};

const capitalizeLike = (original: string, text: string) =>
  /^\p{Lu}/u.test(original) ? text[0].toUpperCase() + text.slice(1) : text;

function substituteMovement(text: string, level: ScaledLevel): string {
  const match = SUBSTITUTIONS.find(({ pattern }) => text.search(pattern) >= 0);
  const replacement = match?.[level];
  if (!match || !replacement) return text;
  const replaced = text.replace(match.pattern, (_match, plural = 's') =>
    replacement.replace('{s}', plural),
  );
  return capitalizeLike(text, replaced);
}

function scaleLoadToken(token: string, level: ScaledLevel): string {
  if (token.startsWith('k')) return `k${KETTLEBELL_POOD[level][token.slice(1)]}`;
  if (token.startsWith('i')) return `i${Math.min(Number(token.slice(1)), MAX_BOX_INCHES[level])}`;
  return token
    .split('/')
    .map((pounds) => Math.round((Number(pounds) * LOAD_FACTOR[level]) / 5) * 5)
    .join('/');
}

function scaleLoads(text: string, level: ScaledLevel): string {
  return text
    .replace(/\{([^}]+)\}/g, (_match, token: string) => `{${scaleLoadToken(token, level)}}`)
    .replace(
      /com (?:(1,5x o|3\/4 do) )?peso corporal/g,
      (_match, share = '') => `com ${BODY_WEIGHT_SHARE[level][share]} peso corporal`,
    );
}

const parseAmount = (amount: string) => Number(amount.replace('.', '').replace(',', '.'));
const formatAmount = (amount: number) =>
  String(amount)
    .replace('.', ',')
    .replace(/^(\d)(\d{3})$/, '$1.$2');

function halveDistance(amount: number, unit: string): string {
  const half = amount / 2;
  if (unit.startsWith('milha')) {
    if (half < 1) return `${formatAmount(half * 1600)} m`;
    return `${formatAmount(half)} ${half < 2 ? 'milha' : 'milhas'}`;
  }
  if (unit === 'km' && half < 1) return `${half * 1000} m`;
  if (unit === 'km') return `${formatAmount(half)} km`;
  const rounded = unit === 'm' && amount >= 100 ? Math.round(half / 10) * 10 : Math.ceil(half);
  return `${formatAmount(rounded)} ${unit}`;
}

/** Halves the leading reps or rounds; without them, halves the distances and calories. */
function halveVolume(text: string): string {
  const reps = /^\d[\d.]*(?= (?!(?:min|milhas?|km|m|cal|jardas|ft)\b))/;
  if (reps.test(text)) {
    return text
      .replace(reps, (amount) => formatAmount(Math.ceil(parseAmount(amount) / 2)))
      .replace(/^1 rounds/, '1 round');
  }
  return text.replace(
    /(\d[\d.,]*) (milhas?|km|m|cal|jardas|ft)\b/g,
    (_match, amount: string, unit: string) => halveDistance(parseAmount(amount), unit),
  );
}

function halveMovements(movements: Hero['movements']): Hero['movements'] {
  let isBlockHalved = false;
  return movements.map((movement) => {
    // "Round 1:" only names a block, while "3 rounds:" already halves everything inside it.
    if (movement.isHeading) isBlockHalved = !/^Round \d/.test(movement.text);
    if (movement.isNested && isBlockHalved) return movement;
    return { ...movement, text: halveVolume(movement.text) };
  });
}

/**
 * Suggests an easier version. Both levels use lighter loads and simpler movements;
 * the beginner one also halves the volume of workouts for time.
 */
export function scaleHero(hero: Hero, level: Level): Hero {
  if (level === 'rx') return hero;
  const curated = CURATED[hero.id]?.[level];
  if (curated) return { ...hero, movements: curated.split(';').map(parseMovement), note: null };

  const { formatCode, scoreType } = hero;
  const scaleText = (text: string) => scaleLoads(substituteMovement(text, level), level);
  const isHalved = level === 'beginner' && scoreType === 'time';
  const movements =
    isHalved && formatCode === 'FT' ? halveMovements(hero.movements) : hero.movements;
  const halveNote = (text: string) =>
    isHalved
      ? text.replace(/(?<=somar )\d+|\d+(?= rounds)/, (count) =>
          String(Math.ceil(Number(count) / 2)),
        )
      : text;
  const note = hero.note
    ?.replace(strings.heroes.optionalVest, '')
    .replace(strings.heroes.requiredVest, '')
    .replace(/(Use|Opcional:) colete.*/, '')
    .trim();
  return {
    ...hero,
    ...(isHalved &&
      parseFormat(formatCode.replace(/\d+/g, (count) => String(Math.ceil(Number(count) / 2))))),
    movements: movements.map((movement) => ({ ...movement, text: scaleText(movement.text) })),
    note: note ? scaleText(halveNote(note)) : null,
  };
}

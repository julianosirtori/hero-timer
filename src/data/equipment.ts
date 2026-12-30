import { HEROES, type Hero } from './heroes';

/** In the order shown by the filter. */
export const EQUIPMENT = [
  'barbell',
  'dumbbell',
  'kettlebell',
  'plate',
  'pullUpBar',
  'rings',
  'rope',
  'jumpRope',
  'box',
  'ball',
  'sandbag',
  'ghd',
  'sled',
  'run',
  'rower',
  'bike',
  'pool',
  'vest',
] as const;

export type Equipment = (typeof EQUIPMENT)[number];

const OTHER_WEIGHTS = /\bDB\b|dumbbell|\bKBs?\b|kettlebell|goblet|medicine ball|sandbag/i;
const BARBELL =
  /deadlift|\bcleans?\b|jerk|snatch|thruster|(?<!air )\bsquats?\b|(bench|push|shoulder) press|shoulder-to-overhead|bent-over row|(back|front)-rack|overhead (walk|walking lunge)\b|barbell|lunges with load|over the bar\b|bar-facing/i;

const PATTERNS: Record<Exclude<Equipment, 'barbell' | 'vest'>, RegExp> = {
  dumbbell: /\bDB\b|dumbbell|farmers carry(?! with)|waiter's walk|Station \d: Turkish get-ups/i,
  kettlebell: /\bKBs?\b|kettlebell|goblet/i,
  plate: /\bplate\b/i,
  pullUpBar: /(?<!ring )pull-up|bar muscle-up|toes-to-bar|knees-to-elbows|hanging/i,
  rings: /\brings?\b|(?<!bar )muscle-up|strict dips/i,
  rope: /rope climb/i,
  jumpRope: /-unders/i,
  box: /\bbox\b|step-ups/i,
  ball: /wall ball|medicine ball|ball slam/i,
  sandbag: /sandbag|\bruck\b|run .* with load/i,
  ghd: /GHD|back extension/i,
  sled: /sled/i,
  run: /\brun(ning)?\b|sprint|shuttle/i,
  rower: /\brow(er)?\b(?! or run)/i,
  bike: /bike/i,
  pool: /swim/i,
};

/** Workouts whose movement names do not tell which equipment they use. */
const EXCEPTIONS: Record<string, Equipment[]> = {
  arnie: ['kettlebell'],
  'josh-o': ['dumbbell', 'run', 'rower'],
};

function findEquipment({ id, movements, note }: Hero): Equipment[] {
  if (EXCEPTIONS[id]) return EXCEPTIONS[id];
  const parts = movements.flatMap(({ text }) => text.split(' + '));
  // Some notes prescribe running or jumping rope between the movements.
  const partsAndNote = [...parts, note ?? ''];
  return EQUIPMENT.filter((equipment) => {
    if (equipment === 'vest') return /^Wear a vest/.test(note ?? '');
    if (equipment === 'barbell') {
      return parts.some((part) => BARBELL.test(part) && !OTHER_WEIGHTS.test(part));
    }
    const usesNote = equipment === 'run' || equipment === 'jumpRope';
    return (usesNote ? partsAndNote : parts).some((part) => PATTERNS[equipment].test(part));
  });
}

const equipmentByHero = new Map(HEROES.map((hero) => [hero.id, findEquipment(hero)]));

export const getEquipment = (hero: Hero): Equipment[] => equipmentByHero.get(hero.id) ?? [];

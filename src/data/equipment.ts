import { strings } from '@/i18n/ptBR';

import { HEROES, type Hero } from './heroes';

export type Equipment = keyof typeof strings.heroes.equipment;

export const EQUIPMENT = Object.keys(strings.heroes.equipment) as Equipment[];

const OTHER_WEIGHTS = /\bDB\b|dumbbell|\bKBs?\b|kettlebell|goblet|medicine ball|sandbag/i;
const BARBELL =
  /deadlift|\bcleans?\b|jerk|snatch|thruster|(?<!air )\bsquats?\b|(bench|push|shoulder) press|shoulder-to-overhead|bent-over row|(back|front)-rack|overhead (walk|walking lunge)\b|barbell|lunges com carga|(por cima da|carregando a|com) barra|bar-facing/i;

const PATTERNS: Record<Exclude<Equipment, 'barbell' | 'vest'>, RegExp> = {
  dumbbell: /\bDB\b|dumbbell|farmers carry(?! com)|waiter's walk|estação: Turkish get-ups/i,
  kettlebell: /\bKBs?\b|kettlebell|goblet/i,
  plate: /anilha/i,
  pullUpBar:
    /(?<!ring )pull-up|bar muscle-up|toes-to-bar|knees-to-elbows|pendurado na barra|hanging hip/i,
  rings: /\bring\b|\brings\b|argolas|(?<!bar )muscle-up|strict dips/i,
  rope: /rope climb/i,
  jumpRope: /-unders/i,
  box: /box|caixa|step-ups(?! com barra)/i,
  ball: /wall ball|medicine ball|ball slam/i,
  sandbag: /sandbag|mochila|corrida .* com carga/i,
  ghd: /GHD|back extension/i,
  sled: /sled/i,
  run: /corrida|sprint|shuttle|correr/i,
  rower: /remo(?! ou corrida)/i,
  bike: /bike/i,
  pool: /natação/i,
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
    if (equipment === 'vest') return /^Use colete/.test(note ?? '');
    if (equipment === 'barbell') {
      return parts.some((part) => BARBELL.test(part) && !OTHER_WEIGHTS.test(part));
    }
    const usesNote = equipment === 'run' || equipment === 'jumpRope';
    return (usesNote ? partsAndNote : parts).some((part) => PATTERNS[equipment].test(part));
  });
}

const equipmentByHero = new Map(HEROES.map((hero) => [hero.id, findEquipment(hero)]));

export const getEquipment = (hero: Hero): Equipment[] => equipmentByHero.get(hero.id) ?? [];

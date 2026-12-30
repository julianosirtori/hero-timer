export type WeightUnit = 'kg' | 'lb';

const KILOGRAMS_PER_POUND = 0.45359237;
const CENTIMETERS_PER_INCH = 2.54;
const NON_BREAKING_SPACE = '\u00a0';

/** Commercial kettlebell sizes, keyed by pood. */
const KETTLEBELLS: Record<string, Record<WeightUnit, number>> = {
  '0.75': { lb: 26, kg: 12 },
  '1': { lb: 35, kg: 16 },
  '1.5': { lb: 53, kg: 24 },
  '2': { lb: 70, kg: 32 },
};

const convertPounds = (pounds: number, unit: WeightUnit) =>
  unit === 'lb' ? pounds : Math.round(pounds * KILOGRAMS_PER_POUND);

function formatLoadToken(token: string, unit: WeightUnit, inchesLabel: string): string {
  if (token.startsWith('k'))
    return [KETTLEBELLS[token.slice(1)][unit], unit].join(NON_BREAKING_SPACE);
  if (token.startsWith('i')) {
    const inches = Number(token.slice(1));
    return unit === 'lb'
      ? [inches, inchesLabel].join(NON_BREAKING_SPACE)
      : [Math.round(inches * CENTIMETERS_PER_INCH), 'cm'].join(NON_BREAKING_SPACE);
  }
  const weights = token.split('/').map((pounds) => convertPounds(Number(pounds), unit));
  return [weights.join('/'), unit].join(NON_BREAKING_SPACE);
}

/** Replaces load tokens such as {135} or {k2} with a value in the chosen unit. */
export function renderLoads(text: string, unit: WeightUnit, inchesLabel: string): string {
  return text.replace(
    /\s*\{([^}]+)\}/g,
    (_match, token: string) => ` (${formatLoadToken(token, unit, inchesLabel)})`,
  );
}

export type ScoreType = 'time' | 'rounds' | 'reps';

export type ResultScore = {
  /** Seconds. */
  time?: number;
  rounds?: number;
  reps?: number;
};

export type Result = ResultScore & {
  id: string;
  heroId: string;
  /** Local calendar date, YYYY-MM-DD. */
  date: string;
  createdAt: number;
  rx: boolean;
  notes: string;
};

/** Positive when `a` beats `b`. */
function compareScores(a: ResultScore, b: ResultScore, scoreType: ScoreType): number {
  switch (scoreType) {
    case 'time':
      return (b.time ?? Infinity) - (a.time ?? Infinity);
    case 'rounds':
      return (a.rounds ?? 0) - (b.rounds ?? 0) || (a.reps ?? 0) - (b.reps ?? 0);
    case 'reps':
      return (a.reps ?? 0) - (b.reps ?? 0);
  }
}

/** Newest first. */
export function compareByMostRecent(a: Result, b: Result): number {
  return b.date.localeCompare(a.date) || b.createdAt - a.createdAt;
}

/** Best Rx result. Scaled results only count while there is no Rx one; ties go to the oldest. */
export function findRecord(results: Result[], scoreType: ScoreType): Result | null {
  const rxResults = results.filter((result) => result.rx);
  const candidates = rxResults.length > 0 ? rxResults : results;
  const ranked = [...candidates].sort(
    (a, b) => compareScores(b, a, scoreType) || -compareByMostRecent(a, b),
  );
  return ranked[0] ?? null;
}

export function groupByHero(results: Result[]): Map<string, Result[]> {
  const resultsByHero = new Map<string, Result[]>();
  for (const result of results) {
    const heroResults = resultsByHero.get(result.heroId);
    if (heroResults) heroResults.push(result);
    else resultsByHero.set(result.heroId, [result]);
  }
  return resultsByHero;
}

const isOptionalAmount = (value: unknown) =>
  value === undefined || (typeof value === 'number' && Number.isFinite(value) && value >= 0);

/** Validates data read from storage or from a backup file. */
export function isResult(value: unknown): value is Result {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.heroId === 'string' &&
    typeof candidate.date === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(candidate.date) &&
    typeof candidate.createdAt === 'number' &&
    typeof candidate.rx === 'boolean' &&
    typeof candidate.notes === 'string' &&
    isOptionalAmount(candidate.time) &&
    isOptionalAmount(candidate.rounds) &&
    isOptionalAmount(candidate.reps)
  );
}

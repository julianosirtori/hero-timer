// Run with `npm test` (Node 22.18 or newer).
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { test } from 'node:test';

// The app omits file extensions and uses the "@/" alias; Node needs both resolved.
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('@/')) {
      return nextResolve(new URL(`../src/${specifier.slice(2)}.ts`, import.meta.url).href, context);
    }
    const needsExtension = specifier.startsWith('.') && !specifier.endsWith('.ts');
    return nextResolve(needsExtension ? `${specifier}.ts` : specifier, context);
  },
});

const { getFormatLabel, HEROES, searchHeroes } = await import('../src/data/heroes.ts');
const { getEquipment } = await import('../src/data/equipment.ts');
const { scaleHero } = await import('../src/data/scaling.ts');
const { maskDisplayDate, parseDisplayDate } = await import('../src/domain/dates.ts');
const { formatDuration, formatScore } = await import('../src/domain/format.ts');
const { renderLoads } = await import('../src/domain/loads.ts');
const { TRANSLATIONS } = await import('../src/i18n/translations.ts');
const { translateWorkoutText } = await import('../src/i18n/workoutText.ts');
const { createFormValues, validateResultForm } = await import('../src/domain/resultForm.ts');
const { findRecord } = await import('../src/domain/results.ts');
const { buildSegments, getCue, getTimerState, getTotalDuration } =
  await import('../src/domain/timer.ts');
const { parseBackup, serializeBackup } = await import('../src/services/backupFormat.ts');

const createResult = (overrides: object) => ({
  id: 'result',
  heroId: 'murph',
  date: '2026-01-01',
  createdAt: 1,
  rx: true,
  notes: '',
  ...overrides,
});

test('every hero workout is well formed', () => {
  assert.equal(HEROES.length, 254);
  assert.equal(new Set(HEROES.map(({ id }) => id)).size, HEROES.length);
  for (const { name, movements, note, timerConfig } of HEROES) {
    assert.ok(movements.length > 0 && movements.every(({ text }) => text), name);
    for (const unit of ['kg', 'lb'] as const) {
      const rendered = [...movements.map(({ text }) => text), note ?? '']
        .map((text) => renderLoads(text, unit, 'in'))
        .join(' ');
      assert.doesNotMatch(rendered, /[{}@]|NaN|undefined/, name);
    }
    movements.forEach(({ isHeading }, index) => {
      if (isHeading) assert.ok(movements[index + 1]?.isNested, `${name}: empty block`);
    });
    const duration = getTotalDuration(timerConfig);
    assert.ok(duration === null || duration > 0, name);
  }
});

test('search matches names first, then movements', () => {
  assert.equal(searchHeroes(HEROES, 'MURPH')[0].name, 'Murph');
  assert.equal(searchHeroes(HEROES, 'rene')[0].name, 'René');
  assert.ok(searchHeroes(HEROES, 'rope climb').length > 20);
  assert.ok(searchHeroes(HEROES, 'corrida 800').length > 20);
  assert.ok(searchHeroes(HEROES, 'run 800').length > 20);
});

const getHero = (id: string) => HEROES.find((hero) => hero.id === id)!;

test('equipment is derived from the movements', () => {
  assert.deepEqual(getEquipment(getHero('dt')), ['barbell']);
  assert.deepEqual(getEquipment(getHero('murph')), ['pullUpBar', 'run']);
  assert.deepEqual(getEquipment(getHero('dallas-5')), ['barbell', 'dumbbell', 'box', 'rower']);
  assert.deepEqual(getEquipment(getHero('coffland')), ['pullUpBar', 'run']);
  assert.ok(getEquipment(getHero('peyton')).includes('jumpRope'));
  assert.deepEqual(getEquipment(getHero('jt')), ['rings']);
  for (const hero of HEROES) {
    const hasWeight = hero.movements.some(({ text }) => /\{[\dk]/.test(text));
    if (hasWeight) assert.ok(getEquipment(hero).length > 0, hero.name);
  }
});

test('scaled versions are lighter, simpler and well formed', () => {
  const textOf = (id: string, level: 'intermediate' | 'beginner') =>
    scaleHero(getHero(id), level).movements.map(({ text }) => text);
  assert.equal(textOf('murph', 'intermediate')[1], '20 rounds:');
  assert.equal(scaleHero(getHero('dt'), 'beginner').targetRounds, 3);
  assert.equal(
    getFormatLabel(scaleHero(getHero('dt'), 'beginner'), TRANSLATIONS.en),
    '3 rounds for time',
  );
  assert.deepEqual(textOf('dt', 'intermediate')[0], '12 deadlifts {115}');
  assert.deepEqual(textOf('schmalls', 'beginner').slice(0, 4), [
    'Run 400 m',
    '1 round:',
    '50 burpees',
    '40 ring rows',
  ]);
  for (const hero of HEROES) {
    for (const level of ['intermediate', 'beginner'] as const) {
      const scaled = scaleHero(hero, level);
      assert.equal(scaled.movements.length, hero.movements.length + (hero.id === 'murph' ? 1 : 0));
      const rendered = [...scaled.movements.map(({ text }) => text), scaled.note ?? '']
        .map((text) => renderLoads(text, 'kg', 'in'))
        .join(' ');
      assert.doesNotMatch(rendered, /[{}@]|NaN|undefined|null|(^| )0 /, hero.name);
    }
  }
});

test('workouts are fully translated to Portuguese', () => {
  const toPortuguese = (text: string) => translateWorkoutText(text, 'pt-BR');
  assert.equal(toPortuguese('Run 1.5 miles'), 'Corrida 1,5 milha');
  assert.equal(toPortuguese('Row 2,000 m'), 'Remo 2.000 m');
  assert.equal(toPortuguese('8 KB swings {k1.5}'), '8 KB swings {k1.5}');
  const englishWords =
    /\b(the|with|and|or|of|for|to|from|at|each|every|right|left|run|row|rest|mile|miles|yards|swim|over|per|wear|until|knee push)(?![\wÀ-ÿ])/i;
  for (const hero of HEROES) {
    for (const level of ['rx', 'intermediate', 'beginner'] as const) {
      const { movements, note } = scaleHero(hero, level);
      for (const text of [...movements.map((movement) => movement.text), note ?? '']) {
        // Hyphenated names such as toes-to-bar, ring rows and shuttle runs stay in English.
        const withoutNames = toPortuguese(text).replace(
          /\S+-\S+|ring rows?|shuttle runs?|burpees to target/gi,
          '',
        );
        assert.doesNotMatch(withoutNames, englishWords, `${hero.name}: ${text}`);
      }
    }
  }
});

test('tabata alternates work and rest and skips the last rest', () => {
  const config = { mode: 'interval', work: 20, rest: 10, rounds: 8 } as const;
  const segments = buildSegments(config);
  const stateAtSecond = (second: number) => {
    const { phase, displaySeconds, round } = getTimerState(segments, second * 1000, 10);
    return [phase, displaySeconds, round];
  };
  assert.equal(segments.length, 15);
  assert.equal(getTotalDuration(config), 230);
  assert.deepEqual(stateAtSecond(0), ['countdown', 10, 1]);
  assert.deepEqual(stateAtSecond(10), ['work', 20, 1]);
  assert.deepEqual(stateAtSecond(30), ['rest', 10, 1]);
  assert.deepEqual(stateAtSecond(40), ['work', 20, 2]);
  assert.deepEqual(stateAtSecond(240), ['done', 0, 8]);
});

test('cues play in the last 3 seconds and at each transition', () => {
  const segments = buildSegments({ mode: 'emom', interval: 60, rounds: 2 });
  const cues: string[] = [];
  let previousState = null;
  for (let elapsedMs = 0; elapsedMs <= 131_000; elapsedMs += 50) {
    const nextState = getTimerState(segments, elapsedMs, 10);
    const cue = getCue(previousState, nextState);
    if (cue) cues.push(`${elapsedMs / 1000}:${cue}`);
    previousState = nextState;
  }
  assert.deepEqual(cues, [
    ...['7:tick', '8:tick', '9:tick', '10:go'],
    ...['67:tick', '68:tick', '69:tick', '70:go'],
    ...['127:tick', '128:tick', '129:tick', '130:end'],
  ]);
});

test('for time counts up and stops at the time cap', () => {
  const openEnded = buildSegments({ mode: 'forTime', timeCap: null });
  assert.equal(getTimerState(openEnded, 3_763_900, 10).displaySeconds, 3753);
  const capped = getTimerState(buildSegments({ mode: 'forTime', timeCap: 60 }), 90_000, 10);
  assert.deepEqual([capped.phase, capped.displaySeconds, capped.workMs], ['done', 60, 60_000]);
  assert.equal(formatDuration(3753), '1:02:33');
});

test('records prefer rx, then the best score, then the oldest result', () => {
  const slowRx = createResult({ id: 'slow-rx', time: 500 });
  const fastRx = createResult({ id: 'fast-rx', time: 400 });
  const fastestScaled = createResult({ id: 'fastest-scaled', time: 300, rx: false });
  const laterTie = createResult({ id: 'later-tie', time: 400, date: '2026-02-01' });
  assert.equal(findRecord([slowRx, fastestScaled, laterTie, fastRx], 'time')?.id, 'fast-rx');
  assert.equal(findRecord([fastestScaled], 'time')?.id, 'fastest-scaled');
  assert.equal(findRecord([], 'time'), null);

  const fiveRounds = createResult({ id: 'five', rounds: 5, reps: 30 });
  const sixRounds = createResult({ id: 'six', rounds: 6, reps: 0 });
  assert.equal(findRecord([fiveRounds, sixRounds], 'rounds')?.id, 'six');
  assert.equal(formatScore(fiveRounds, 'rounds', TRANSLATIONS.en), '5 + 30');
});

test('dates reject impossible and future days', () => {
  assert.equal(maskDisplayDate('05032024'), '05/03/2024');
  assert.equal(parseDisplayDate('05/03/2024'), '2024-03-05');
  assert.equal(parseDisplayDate('31/02/2024'), null);
  assert.equal(parseDisplayDate('01/01/2999'), null);
});

test('result form validates and converts the typed values', () => {
  const values = createFormValues({ time: 3753, date: '2026-01-02' });
  assert.deepEqual([values.hours, values.minutes, values.seconds], ['1', '2', '33']);
  const valid = validateResultForm(values, 'time');
  assert.ok(valid.ok && valid.value.time === 3753 && valid.value.date === '2026-01-02');
  assert.equal(validateResultForm({ ...values, seconds: '75' }, 'time').ok, false);
  assert.equal(validateResultForm(createFormValues({}), 'rounds').ok, false);
  assert.equal(validateResultForm({ ...values, date: '99/99/2020' }, 'time').ok, false);
});

test('backups survive a round trip and reject other files', () => {
  const backup = { results: [createResult({ time: 400 })], favoriteIds: ['murph'] };
  assert.deepEqual(parseBackup(serializeBackup(backup)), backup);
  assert.throws(() => parseBackup('{"app":"other","results":[]}'));
});

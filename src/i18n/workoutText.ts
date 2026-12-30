import type { Language } from './translations';

/**
 * Workouts are written in English in `src/data`. Most movement names are the same in both
 * languages, so only the words around them are translated. Order matters: longer phrases first.
 */
const PORTUGUESE_RULES: [RegExp, string][] = [
  // Notes
  [/^A single kettlebell (\{\w[\d.]*\}) throughout\./, 'Um único kettlebell $1 do começo ao fim.'],
  [/Start every round with 50 m of bear crawl\./, 'Comece cada round com 50 m de bear crawl.'],
  [
    /During the (\d+) rounds, the partner holds the bar in the front rack\./,
    'Durante os $1 rounds, o parceiro segura a barra em front rack.',
  ],
  [/Split the work as you like\./, 'Divida como quiser.'],
  [
    /Sprint 50 yards \(45 m\) between movements\./,
    'Faça um sprint de 50 jardas (45 m) entre os exercícios.',
  ],
  [/Rest 30 s between rounds\./, 'Descanse 30 s entre os rounds.'],
  [/(\d+) min time cap\./, 'Limite de $1 min.'],
  [/Finish with 19 air squats as a group\./, 'Ao final, 19 air squats em grupo.'],
  [
    /Solo: 5 reps of each per round and a heavy sandbag for the carry\./,
    'Sozinho: 5 reps de cada por round e sandbag pesado no carry.',
  ],
  [
    /Alternate: 1 clean and 10 (.+), 2 cleans and 9 (.+), up to 10 cleans and 1 (.+)\./,
    'Alterne: 1 clean e 10 $1, 2 cleans e 9 $2, até 10 cleans e 1 $3.',
  ],
  [/Wear a vest or body armor\./, 'Use colete ou armadura.'],
  [/Wear a vest /, 'Use colete '],
  [/Optional: vest /, 'Opcional: colete '],
  [/Teams of (\d)\./, 'Time de $1.'],
  [/Alternate the front leg in the split\./, 'Alterne a perna da frente no split.'],
  [/Score: total /, 'Placar: total de '],
  [
    /You may split the pull-ups, push-ups and squats as you like\./,
    'Pode dividir pull-ups, push-ups e squats como quiser.',
  ],
  [/No rest between blocks\./, 'Sem descanso entre os blocos.'],
  [
    /Do 40 (.+) every 2 min of the AMRAP, starting at 0:00\./,
    'Faça 40 $1 a cada 2 min do AMRAP, começando no 0:00.',
  ],
  [/Switch movements every minute\./, 'Troque de exercício a cada minuto.'],
  [/Solo: rest 60 s between rounds\./, 'Sozinho: descanse 60 s entre os rounds.'],
  [
    /Every 5 min of running, stop and do 50 air squats and 50 (.+)\./,
    'A cada 5 min de corrida, pare e faça 50 air squats e 50 $1.',
  ],
  [/Repeat until you reach (\d+) thrusters\./, 'Repita até somar $1 thrusters.'],

  // Block headings
  [/(\d+:\d+) to (\d+:\d+)/, '$1 a $2'],
  [/In the remaining time, AMRAP of:/, 'No tempo restante, AMRAP de:'],
  [/, AMRAP of:/, ', AMRAP de:'],
  [/On each drop:/, 'A cada queda:'],
  [/Repeat until time runs out:/, 'Repita até o fim do tempo:'],
  [/Rounds of (.+) reps of:/, 'Rounds de $1 reps de:'],
  [/Station (\d):/, '$1ª estação:'],

  // Whole lines
  [/to run 400 m and rest the remainder/, 'para correr 400 m e descansar o que sobrar'],
  [/Accumulate (\d+) min hanging from the bar/, 'Acumule $1 min pendurado na barra'],
  [/^At 20:00, run /, 'Aos 20:00, corrida '],
  [/^Rest until /, 'Descanso até '],
  [/Heavy back squat, one per member/, 'Back squat pesado, um por integrante'],
  [/slow ring lowers from inverted/, 'descidas lentas nas argolas, saindo invertido'],
  [/Max unbroken thrusters/, 'Máximo de thrusters sem soltar a barra'],
  [/s handstand hold or wall sit/, 's de handstand hold ou wall sit'],
  [/ min to find a (\dRM) /, ' min para achar $1 de '],
  [/shuttle sprint of 5, 10 and 15 yards/, 'shuttle sprint de 5, 10 e 15 jardas'],
  [/with 3 burpees every 5 jumps/, 'com 3 burpees a cada 5 saltos'],
  [/one DB (\{\d+\}) and one (\{\d+\})/, 'um DB de $1 e um de $2'],
  [/ft versa climber or (.+) m row\/ski/, 'ft de versa climber ou $1 m de remo/ski'],
  [/^Carry plate for /, 'Carregar anilha por '],
  [/^Carry sandbag for /, 'Carregar sandbag por '],
  [/m with heavy sandbag/, 'm com sandbag pesado'],
  [/yards \(45 m\) swim/, 'jardas (45 m) de natação'],
  [/partner carry/, 'carregando o parceiro'],
  [/barbell carry in pairs/, 'carregando a barra em dupla'],
  [/m dumbbell carry/, 'm carregando o dumbbell'],
  [/^(\d+) mile farmers carry/, '$1 milha de farmers carry'],

  // Loads and equipment
  [/at half body weight/, 'com metade do peso corporal'],
  [/at (\d\/\d) body weight/, 'com $1 do peso corporal'],
  [/at (\d\.\d)x body weight/, 'com $1x o peso corporal'],
  [/at body weight/, 'com peso corporal'],
  [/with overhead plate/, 'com anilha overhead'],
  [/with plate/, 'com anilha'],
  [/with empty barbell/, 'com barra vazia'],
  [/with barbells/, 'com barras'],
  [/with barbell/, 'com barra'],
  [/, box /, ', caixa '],
  [/with ruck or vest/, 'com mochila ou colete'],
  [/with ruck/, 'com mochila'],
  [/with load/, 'com carga'],
  [/with support/, 'com apoio'],
  [/with (medicine ball|dumbbell|kettlebell|2 KBs)/, 'com $1'],
  [/on dumbbells/, 'nos dumbbells'],
  [/over the bar\b/, 'por cima da barra'],
  [/over the ruck/, 'por cima da mochila'],
  [/over the rower/, 'por cima do remo'],
  [/over the shoulder/, 'por cima do ombro'],

  // Qualifiers
  [/ from the floor to standing/, ', do chão até ficar em pé'],
  [/from seated/, 'saindo sentado'],
  [/right arm/, 'braço direito'],
  [/left arm/, 'braço esquerdo'],
  [/per arm/, 'por braço'],
  [/before the clock/, 'antes do relógio'],
  [/, alternating/, ' alternados'],
  [/, synchronized/, ' sincronizados'],
  [/, total$/, ' no total'],
  [/, each(?=$| \{)/, ' cada'],
  [/, together$/, ' juntos'],
  [/, backwards$/, ' de costas'],
  [/in pairs/, 'em dupla'],
  [/^Knee push-up(s?)/, 'Push-up$1 com os joelhos no chão'],
  [/knee push-up(s?)/, 'push-up$1 com os joelhos no chão'],
  [/^Max /, 'Máximo de '],

  // Cardio, rest and units
  [/^Easy run /, 'Corrida leve '],
  [/^Row or run /, 'Remo ou corrida '],
  [/^Run /, 'Corrida '],
  [/^Row /, 'Remo '],
  [/row for calories/, 'remo por calorias'],
  [/^Swim /, 'Natação '],
  [/^Rest /, 'Descanso '],
  [/(shuttle (?:run|sprint)s) of /i, '$1 de '],
  [/ min of /, ' min de '],
  [/\b(1(?:\.\d+)?) miles?\b/, '$1 milha'],
  [/ miles\b/, ' milhas'],
  [/ yards\b/, ' jardas'],
];

const swapSeparators = (amount: string) =>
  amount.replace(/[.,]/g, (separator) => (separator === '.' ? ',' : '.'));

/** Translates a movement, heading or note of a workout, keeping load tokens such as {k1.5}. */
export function translateWorkoutText(text: string, language: Language): string {
  if (language === 'en') return text;
  return PORTUGUESE_RULES.reduce(
    (translated, [pattern, replacement]) => translated.replace(pattern, replacement),
    text,
  ).replace(/\{[^}]+\}|\d+(?:[.,]\d+)+/g, (match) =>
    match.startsWith('{') ? match : swapSeparators(match),
  );
}

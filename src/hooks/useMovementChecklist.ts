import { useState } from 'react';

import type { Hero } from '@/data/heroes';

/** Tracks which movements were checked off during a workout, by index. */
export function useMovementChecklist(hero: Hero | undefined) {
  const [doneIndexes, setDoneIndexes] = useState<number[]>([]);

  const toggle = (index: number) =>
    setDoneIndexes((done) =>
      done.includes(index) ? done.filter((item) => item !== index) : [...done, index],
    );

  const clear = () => setDoneIndexes([]);

  // Each round starts with a clean checklist, except for movements done only once, outside a block.
  // shortcut: clears every block, track the current one if workouts with several blocks need it.
  const startNextRound = () => {
    const repeatsEverything = hero?.scoreType === 'rounds' || hero?.targetRounds != null;
    setDoneIndexes((done) =>
      repeatsEverything ? [] : done.filter((index) => !hero?.movements[index].isNested),
    );
  };

  return { doneIndexes, toggle, clear, startNextRound };
}

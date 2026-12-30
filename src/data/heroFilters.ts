import type { ScoreType } from '@/domain/results';

import { getEquipment, type Equipment } from './equipment';
import type { Hero } from './heroes';

export type FormatFilter = 'all' | ScoreType;
export type TeamFilter = 'all' | 'solo' | 'team';

export type HeroFilters = {
  format: FormatFilter;
  team: TeamFilter;
  missingEquipment: Equipment[];
};

export const NO_FILTERS: HeroFilters = { format: 'all', team: 'all', missingEquipment: [] };

export const hasActiveFilters = ({ format, team, missingEquipment }: HeroFilters) =>
  format !== 'all' || team !== 'all' || missingEquipment.length > 0;

export const matchesFilters = (hero: Hero, { format, team, missingEquipment }: HeroFilters) =>
  (format === 'all' || hero.scoreType === format) &&
  (team === 'all' || hero.isTeamWorkout === (team === 'team')) &&
  !getEquipment(hero).some((equipment) => missingEquipment.includes(equipment));

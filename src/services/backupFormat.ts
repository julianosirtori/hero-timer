import { toIsoDate } from '@/domain/dates';
import { isResult, type Result } from '@/domain/results';

const APP_ID = 'hero-timer';
const BACKUP_VERSION = 1;

export type Backup = { results: Result[]; favoriteIds: string[] };

export const BACKUP_MIME_TYPE = 'application/json';

export const getBackupFileName = () => `${APP_ID}-${toIsoDate(new Date())}.json`;

export function serializeBackup({ results, favoriteIds }: Backup): string {
  return JSON.stringify({ app: APP_ID, version: BACKUP_VERSION, results, favoriteIds }, null, 2);
}

export function parseBackup(content: string): Backup {
  const data = JSON.parse(content) as Record<string, unknown> | null;
  if (data?.app !== APP_ID || !Array.isArray(data.results)) throw new Error('Invalid backup file');
  const favoriteIds = Array.isArray(data.favoriteIds) ? data.favoriteIds : [];
  return {
    results: data.results.filter(isResult),
    favoriteIds: favoriteIds.filter((id): id is string => typeof id === 'string'),
  };
}

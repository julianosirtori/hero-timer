import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';

import type { AccentName, ThemeMode } from '@/constants/theme';
import type { WeightUnit } from '@/domain/loads';
import { isResult, type Result } from '@/domain/results';
import type { TimerConfig, TimerConfigByMode, TimerMode } from '@/domain/timer';
import type { Language } from '@/i18n/translations';

const STORAGE_KEY = 'hero-timer/v1';

export type Settings = {
  weightUnit: WeightUnit;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  countdownSeconds: number;
  theme: ThemeMode;
  accent: AccentName;
  language: Language;
};

type PersistedState = {
  results: Result[];
  favoriteIds: string[];
  settings: Settings;
  timerConfigs: TimerConfigByMode;
  selectedMode: TimerMode;
};

type AppState = PersistedState & { isLoaded: boolean };

let state: AppState = {
  isLoaded: false,
  results: [],
  favoriteIds: [],
  settings: {
    weightUnit: 'kg',
    soundEnabled: true,
    hapticsEnabled: true,
    countdownSeconds: 10,
    theme: 'dark',
    accent: 'yellow',
    language: 'pt-BR',
  },
  timerConfigs: {
    forTime: { mode: 'forTime', timeCap: null },
    amrap: { mode: 'amrap', duration: 12 * 60 },
    emom: { mode: 'emom', interval: 60, rounds: 10 },
    interval: { mode: 'interval', work: 20, rest: 10, rounds: 8 },
  },
  selectedMode: 'forTime',
};

const listeners = new Set<() => void>();
let pendingWrite: Promise<void> = Promise.resolve();

function setState(changes: Partial<AppState>) {
  state = { ...state, ...changes };
  listeners.forEach((notify) => notify());
}

/** Writes are queued so that an older snapshot can never overwrite a newer one. */
function persist() {
  const { isLoaded: _isLoaded, ...persistedState } = state;
  const snapshot = JSON.stringify(persistedState);
  pendingWrite = pendingWrite
    .then(() => AsyncStorage.setItem(STORAGE_KEY, snapshot))
    .catch((error) => console.warn('Failed to persist state', error));
}

function updateState(changes: Partial<PersistedState>) {
  setState(changes);
  persist();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** The selector must return a stable reference, such as a field of the state. */
export function useAppState<Selected>(selector: (state: AppState) => Selected): Selected {
  const getSnapshot = () => selector(state);
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export const getAppState = (): Readonly<AppState> => state;

export async function loadAppState() {
  if (state.isLoaded) return;
  try {
    const snapshot = await AsyncStorage.getItem(STORAGE_KEY);
    if (snapshot) setState(restoreSnapshot(JSON.parse(snapshot)));
  } catch (error) {
    console.warn('Failed to load state', error);
  } finally {
    setState({ isLoaded: true });
  }
}

function restoreSnapshot(saved: Partial<PersistedState>): PersistedState {
  return {
    results: Array.isArray(saved.results) ? saved.results.filter(isResult) : [],
    favoriteIds: Array.isArray(saved.favoriteIds) ? saved.favoriteIds : [],
    settings: { ...state.settings, ...saved.settings },
    timerConfigs: { ...state.timerConfigs, ...saved.timerConfigs },
    selectedMode: saved.selectedMode ?? state.selectedMode,
  };
}

export function saveResult(result: Result) {
  const isUpdate = state.results.some(({ id }) => id === result.id);
  updateState({
    results: isUpdate
      ? state.results.map((existing) => (existing.id === result.id ? result : existing))
      : [...state.results, result],
  });
}

export function deleteResult(resultId: string) {
  updateState({ results: state.results.filter(({ id }) => id !== resultId) });
}

export function toggleFavorite(heroId: string) {
  const { favoriteIds } = state;
  updateState({
    favoriteIds: favoriteIds.includes(heroId)
      ? favoriteIds.filter((id) => id !== heroId)
      : [...favoriteIds, heroId],
  });
}

export function updateSettings(changes: Partial<Settings>) {
  updateState({ settings: { ...state.settings, ...changes } });
}

export function saveTimerConfig(config: TimerConfig) {
  updateState({ timerConfigs: { ...state.timerConfigs, [config.mode]: config } });
}

export function selectTimerMode(selectedMode: TimerMode) {
  updateState({ selectedMode });
}

/** Adds what is missing and never overwrites. Returns how many results were added. */
export function mergeBackup(backup: { results: Result[]; favoriteIds: string[] }): number {
  const existingIds = new Set(state.results.map(({ id }) => id));
  const newResults = backup.results.filter(({ id }) => !existingIds.has(id));
  updateState({
    results: [...state.results, ...newResults],
    favoriteIds: [...new Set([...state.favoriteIds, ...backup.favoriteIds])],
  });
  return newResults.length;
}

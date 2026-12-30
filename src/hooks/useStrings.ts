import { TRANSLATIONS, type Strings } from '@/i18n/translations';
import { useAppState } from '@/state/store';

export function useStrings(): Strings {
  return TRANSLATIONS[useAppState((state) => state.settings.language)];
}

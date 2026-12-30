import { en, type Strings } from './en';
import { ptBR } from './ptBR';

export type Language = 'pt-BR' | 'en';

export const TRANSLATIONS: Record<Language, Strings> = { 'pt-BR': ptBR, en };

export type { Strings };

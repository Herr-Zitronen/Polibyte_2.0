import type { Locale } from '../lib/i18n';
import { en } from './en';
import { es } from './es';

const DICTS = { es, en } as const;
/** Textos de interfaz del idioma pedido. */
export const t = (locale: Locale) => DICTS[locale];

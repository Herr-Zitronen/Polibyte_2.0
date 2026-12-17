// i18n · Lógica pura: idiomas, rutas y alternativas hreflang. Español en la raíz (sin prefijo), inglés en /en/.

export const LOCALES = ['es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'es';

/** Páginas (ruta sin prefijo) que ya existen en todos los idiomas. Solo ellas declaran hreflang y salen en el selector. */
export const TRANSLATED_ROUTES: readonly string[] = ['/unirme/'];

const INTL: Record<Locale, string> = { es: 'es-EC', en: 'en-US' };
const OG: Record<Locale, string> = { es: 'es_EC', en: 'en_US' };

export const isLocale = (v: string): v is Locale => (LOCALES as readonly string[]).includes(v);
export const intlLocale = (l: Locale): string => INTL[l];
export const ogLocale = (l: Locale): string => OG[l];

/** "/en/x/" → "en"; todo lo demás (incluido "/encuentros/") → idioma por defecto. */
export function localeFromPath(pathname: string): Locale {
  const first = pathname.split('/')[1] ?? '';
  return isLocale(first) && first !== DEFAULT_LOCALE ? first : DEFAULT_LOCALE;
}

/** "/en/unirme/" → "/unirme/"; "/en" → "/". */
export function stripLocale(pathname: string): string {
  const l = localeFromPath(pathname);
  if (l === DEFAULT_LOCALE) return pathname;
  return pathname.slice(l.length + 1) || '/';
}

/** Ruta de `pathname` (con o sin prefijo) en el idioma pedido. */
export function localePath(pathname: string, locale: Locale): string {
  const bare = stripLocale(pathname);
  if (locale === DEFAULT_LOCALE) return bare;
  return bare === '/' ? `/${locale}/` : `/${locale}${bare}`;
}

export const isTranslated = (pathname: string): boolean => TRANSLATED_ROUTES.includes(stripLocale(pathname).replace(/\/?$/, '/'));

export interface Alternate {
  hreflang: string;
  href: string;
}

/** `<link rel="alternate" hreflang>` de una página; vacío si no está traducida. x-default apunta al idioma por defecto. */
export function alternates(pathname: string, site: string | URL): Alternate[] {
  if (!isTranslated(pathname)) return [];
  const abs = (l: Locale) => new URL(localePath(pathname, l), site).href;
  return [...LOCALES.map((l) => ({ hreflang: l as string, href: abs(l) })), { hreflang: 'x-default', href: abs(DEFAULT_LOCALE) }];
}

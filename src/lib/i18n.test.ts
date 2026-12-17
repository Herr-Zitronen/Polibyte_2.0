import { describe, expect, it } from 'vitest';
import { alternates, DEFAULT_LOCALE, intlLocale, isLocale, localeFromPath, localePath, ogLocale, stripLocale } from './i18n';
import { en } from '../i18n/en';
import { es } from '../i18n/es';

describe('localeFromPath', () => {
  it('sin prefijo es el idioma por defecto', () => {
    expect(localeFromPath('/')).toBe(DEFAULT_LOCALE);
    expect(localeFromPath('/eventos/')).toBe('es');
  });
  it('detecta /en y no confunde rutas parecidas', () => {
    expect(localeFromPath('/en')).toBe('en');
    expect(localeFromPath('/en/')).toBe('en');
    expect(localeFromPath('/en/unirme/')).toBe('en');
    expect(localeFromPath('/encuentros/')).toBe('es');
  });
});

describe('stripLocale / localePath', () => {
  it('quita el prefijo', () => {
    expect(stripLocale('/en/unirme/')).toBe('/unirme/');
    expect(stripLocale('/en')).toBe('/');
    expect(stripLocale('/unirme/')).toBe('/unirme/');
  });
  it('construye la ruta de cada idioma', () => {
    expect(localePath('/unirme/', 'es')).toBe('/unirme/');
    expect(localePath('/unirme/', 'en')).toBe('/en/unirme/');
    expect(localePath('/', 'en')).toBe('/en/');
    expect(localePath('/en/unirme/', 'es')).toBe('/unirme/');
  });
});

describe('isLocale / intlLocale / ogLocale', () => {
  it('valida y mapea', () => {
    expect(isLocale('en')).toBe(true);
    expect(isLocale('fr')).toBe(false);
    expect(intlLocale('es')).toBe('es-EC');
    expect(intlLocale('en')).toBe('en-US');
    expect(ogLocale('es')).toBe('es_EC');
    expect(ogLocale('en')).toBe('en_US');
  });
});

describe('alternates (hreflang)', () => {
  it('solo ofrece los idiomas en los que la página existe', () => {
    expect(alternates('/unirme/', 'https://x.test')).toEqual([
      { hreflang: 'es', href: 'https://x.test/unirme/' },
      { hreflang: 'en', href: 'https://x.test/en/unirme/' },
      { hreflang: 'x-default', href: 'https://x.test/unirme/' },
    ]);
  });
  it('una página sin traducir no declara alternativas', () => {
    expect(alternates('/equipo/', 'https://x.test')).toEqual([]);
  });
  it('funciona desde la ruta en inglés', () => {
    expect(alternates('/en/unirme/', 'https://x.test').map((a) => a.hreflang)).toEqual(['es', 'en', 'x-default']);
  });
});

describe('diccionarios', () => {
  const keys = (o: object, p = ''): string[] =>
    Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' && v ? keys(v, `${p}${k}.`) : [`${p}${k}`]));
  it('es y en tienen exactamente las mismas claves', () => {
    expect(keys(en).sort()).toEqual(keys(es).sort());
  });
  it('ningún texto queda vacío', () => {
    for (const d of [es, en]) for (const k of keys(d)) expect(k.split('.').reduce<unknown>((a, c) => (a as Record<string, unknown>)[c], d)).not.toBe('');
  });
});

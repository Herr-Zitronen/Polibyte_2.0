import { describe, expect, it } from 'vitest';
import { FADE_FLAG_MAX_AGE_MS, fadeTarget, isFreshFadeFlag } from './page-fade';

const here = new URL('https://polibyte.test/eventos/?x=1');
const click = { button: 0, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false, defaultPrevented: false };
const link = (href: string, extra: { target?: string; download?: boolean } = {}) => ({ href, target: '', download: false, ...extra });

describe('fadeTarget: qué clics oscurecen la página en táctil', () => {
  it('un enlace interno a otra página sí', () => {
    expect(fadeTarget(click, link('https://polibyte.test/equipo/'), here)?.pathname).toBe('/equipo/');
  });

  it('la misma ruta con otra consulta sí (es otra página)', () => {
    expect(fadeTarget(click, link('https://polibyte.test/eventos/?x=2'), here)).not.toBeNull();
  });

  it('teclas modificadoras, botón no principal o clic ya atendido: no', () => {
    for (const k of ['metaKey', 'ctrlKey', 'shiftKey', 'altKey'] as const)
      expect(fadeTarget({ ...click, [k]: true }, link('https://polibyte.test/equipo/'), here)).toBeNull();
    expect(fadeTarget({ ...click, button: 1 }, link('https://polibyte.test/equipo/'), here)).toBeNull();
    expect(fadeTarget({ ...click, defaultPrevented: true }, link('https://polibyte.test/equipo/'), here)).toBeNull();
  });

  it('target o download: no', () => {
    expect(fadeTarget(click, link('https://polibyte.test/equipo/', { target: '_blank' }), here)).toBeNull();
    expect(fadeTarget(click, link('https://polibyte.test/equipo/', { download: true }), here)).toBeNull();
  });

  it('otro origen, mailto o tel: no', () => {
    expect(fadeTarget(click, link('https://github.com/'), here)).toBeNull();
    expect(fadeTarget(click, link('mailto:club@polibyte.test'), here)).toBeNull();
    expect(fadeTarget(click, link('tel:+593000'), here)).toBeNull();
  });

  it('un ancla en la misma página: no', () => {
    expect(fadeTarget(click, link('https://polibyte.test/eventos/?x=1#calendario'), here)).toBeNull();
  });

  it('el laboratorio (/lab/): no', () => {
    expect(fadeTarget(click, link('https://polibyte.test/lab/transitions/'), here)).toBeNull();
  });
});

describe('isFreshFadeFlag: la página nueva solo se tapa si viene de ese clic', () => {
  it('reciente: sí', () => {
    expect(isFreshFadeFlag('1000', 1000 + FADE_FLAG_MAX_AGE_MS - 1)).toBe(true);
  });

  it('vieja, vacía, inválida o del futuro: no', () => {
    expect(isFreshFadeFlag('1000', 1000 + FADE_FLAG_MAX_AGE_MS + 1)).toBe(false);
    expect(isFreshFadeFlag(null, 1000)).toBe(false);
    expect(isFreshFadeFlag('abc', 1000)).toBe(false);
    expect(isFreshFadeFlag('5000', 1000)).toBe(false);
  });
});

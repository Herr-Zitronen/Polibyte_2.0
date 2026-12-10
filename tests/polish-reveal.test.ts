// Apariciones al entrar en pantalla: un IntersectionObserver (fx.ts), una sola vez por elemento, escalonadas.
// Reemplaza la versión con animation-timeline: view(), que se repetía al volver hacia atrás.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

describe('apariciones (data-reveal)', () => {
  const css = read('styles/transitions.css');

  it('solo se ocultan con JS (pb-js) y hasta que entran (is-shown)', () => {
    expect(css).toMatch(/\.pb-js \[data-reveal\]:not\(\.is-shown\) \{[^}]*opacity: 0/);
    expect(read('layouts/Base.astro')).toMatch(/classList\.add\('pb-js'\)/);
  });

  it('ya no dependen de view() (se repetían al volver)', () => {
    expect(css).not.toMatch(/\[data-reveal\][^{]*\{[^}]*animation-timeline/);
  });

  it('solo animan opacity y transform, con el retraso del lote', () => {
    const kf = css.match(/@keyframes pb-reveal \{([\s\S]*?)\n\}/)?.[1] ?? '';
    expect(kf).toMatch(/opacity/);
    expect(kf.replace(/opacity|transform|translateY\([^)]*\)|from|to|none|[\d.\s:;{}]/g, '')).toBe('');
    expect(css).toMatch(/\[data-reveal\]\.is-shown \{[^}]*animation-delay: var\(--pb-d, 0ms\)/);
  });

  it('red de seguridad: si fx.ts no corre, se muestran solos', () => {
    expect(css).toMatch(/pb-reveal-failsafe/);
  });

  it('fx.ts observa una sola vez (unobserve) sin listeners de scroll', () => {
    const fx = read('scripts/fx.ts');
    expect(fx).toMatch(/function initReveal/);
    expect(fx).toMatch(/unobserve/);
    expect(fx).not.toMatch(/addEventListener\(\s*'scroll'/);
  });

  it('movimiento reducido: visibles y quietos, al final del archivo', () => {
    const tail = css.slice(css.lastIndexOf('@media (prefers-reduced-motion: reduce)'));
    expect(tail).toMatch(/\[data-reveal\][^{]*\{[^}]*opacity: 1 !important/);
    expect(tail.trim().endsWith('}')).toBe(true);
  });
});

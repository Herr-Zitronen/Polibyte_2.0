// WOR-200 · Puntos del titular: planos, desde las esquinas, con el mismo movimiento que las líneas a media profundidad.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

describe('WOR-200 · puntos del hero', () => {
  it('reutilizan el movimiento de las líneas (.pb-mouse) con profundidad 0.5', () => {
    const hero = read('components/home/Hero.astro');
    expect(hero).toMatch(/class="pb-hero__dots pb-mouse" data-depth="0\.5"/);
    const fx = read('scripts/fx.ts');
    expect(fx).toMatch(/lineOffset\(p, view, depthOf\(el\)\)/);
  });

  it('dos campos en esquinas opuestas, con desvanecido rectangular (sin máscara radial)', () => {
    const hero = read('components/home/Hero.astro');
    expect(hero).toMatch(/<i class="tl"/);
    expect(hero).toMatch(/<i class="br"/);
    const css = read('styles/hero.css');
    const block = css.slice(css.indexOf('.pb-hero__dots'));
    expect(block).not.toMatch(/radial-gradient\([^)]*(at |closest|farthest)/);
    expect(block).toMatch(/mask-composite: intersect/);
  });

  it('sobresalen 16 px del recorte para que el movimiento no deje franjas', () => {
    expect(read('styles/hero.css')).toMatch(/\.pb-hero__dots \{[^}]*inset: -16px/);
  });

  it('con movimiento reducido no hay transición', () => {
    const css = read('styles/hero.css');
    expect(css.slice(css.lastIndexOf('prefers-reduced-motion'))).toMatch(/\.pb-hero__dots/);
  });
});

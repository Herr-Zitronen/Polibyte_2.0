// WOR-200 ronda 4 · Hero: bruma con puntos finos, quieto. Secciones: contorno punteado de esquina redondeada.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

describe('puntos del hero', () => {
  it('quietos: sin pb-mouse ni data-depth', () => {
    const h = read('components/home/Hero.astro');
    expect(h).toMatch(/<div class="pb-hero__dots" aria-hidden="true"><\/div>/);
    expect(h).not.toMatch(/pb-hero__dots[^>]*(pb-mouse|data-depth)/);
  });
  it('bruma de dos luces y puntos finos con máscara rectangular, sin radial ni círculo en la máscara', () => {
    const css = read('styles/hero.css');
    const b = css.slice(css.indexOf('.pb-hero__dots {'), css.indexOf('@media (prefers-reduced-motion: reduce)', css.indexOf('.pb-hero__dots {')));
    expect(b).toMatch(/\.pb-hero__dots::before/);
    expect(b).toMatch(/\.pb-hero__dots::after/);
    expect(b).toMatch(/mask-image: linear-gradient/);
    expect(b).not.toMatch(/mask-image:[^;]*radial/);
    expect(b).not.toMatch(/animation|transition/);
  });
});

describe('puntos de las secciones', () => {
  const g = read('styles/global.css');
  const rule = /\.pb-dots \{([^}]*)\}/.exec(g)![1]!;
  it('contorno punteado SVG, fuera del flujo y sin eventos', () => {
    expect(rule).toMatch(/position: absolute/);
    expect(rule).toMatch(/pointer-events: none/);
    expect(rule).toMatch(/url\("data:image\/svg\+xml/);
    const svg = decodeURIComponent(/url\("([^"]*)"\)/.exec(rule)![1]!);
    expect(svg).toMatch(/stroke-dasharray='0 10'/);
    expect(svg).toMatch(/rx='150'/);
  });
  it('se desvanece con un degradado lineal', () => {
    expect(rule).toMatch(/mask-image: linear-gradient/);
    expect(rule).not.toMatch(/radial/);
  });
  it('lo usan Próximos eventos, la vitrina y Unirme', () => {
    for (const f of ['components/home/UpcomingEvents.astro', 'components/events/Showcase.astro', 'components/join/JoinForm.astro'])
      expect(read(f), f).toMatch(/class="pb-dots" aria-hidden="true"/);
  });
});

// Ronda 5 · Tarjeta plana (L1): hoja mate de radio 28, sin sombra, grano, degradado ni nodos; contorno punteado interior.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

describe('tarjeta plana', () => {
  const css = read('styles/card.css');
  it('radio 28 y radio interior concéntrico (28 − 1 − 6)', () => {
    expect(read('styles/tokens.css')).toMatch(/--pb-r-card:\s*28px/);
    expect(css).toMatch(/\.pb-card \{[^}]*--pb-r-inner: calc\(var\(--pb-r-card\) - 7px\)[^}]*padding: 6px/);
  });
  it('mate: sin sombra, degradado, vidrio ni nodos', () => {
    expect(css).not.toMatch(/box-shadow|gradient\(160deg|backdrop-filter|filter:|pb-card__n/);
  });
  it('sube sobre el grano de página (z 11) para verse limpia', () => {
    expect(css).toMatch(/\.pb-card \{[^}]*z-index: 11/);
  });
  it('colores planos: azul sobre oscuro, casi blanco sobre papel', () => {
    expect(css).toMatch(/:where\(\.pb-card\) \{[^}]*background: #16257a/);
    expect(css).toMatch(/:where\(\.pb-on-light \.pb-card\) \{[^}]*background: #fbfcfe/);
  });
  it('contorno punteado interior que se desvanece con degradado lineal', () => {
    const b = /\.pb-card\.has-dots::after \{([^}]*)\}/.exec(css)?.[1] ?? '';
    expect(b).toMatch(/border: 2px dotted/);
    expect(b).toMatch(/mask-image: linear-gradient/);
    expect(b).toMatch(/pointer-events: none/);
    expect(b).not.toMatch(/animation|transition/);
  });
  it('Card.astro usa `dots` (sin nodos) y marca data-fx', () => {
    const a = read('components/Card.astro');
    expect(a).toMatch(/dots\?: boolean/);
    expect(a).toMatch(/has-dots/);
    expect(a).not.toMatch(/pb-card__n/);
  });
});

describe('tarjetas dentro de secciones con vidrio', () => {
  const g = read('styles/glass.css');
  it('la sección no aísla y su contenido no abre contexto, para que la hoja (z 11) quede sobre el grano', () => {
    expect(g).toMatch(/\.pb-glass:has\(\.pb-card\) \{[^}]*isolation: auto/);
    expect(g).toMatch(/\.pb-content:has\(\.pb-card\) \{[^}]*z-index: auto/);
  });
});

describe('Qué hacemos con la tarjeta plana', () => {
  const css = read('styles/what-we-do.css');
  it('relleno 40, texto 17/1.65 sin tracking y medida de 34ch', () => {
    expect(css).toMatch(/\.pb-qitem \{[^}]*padding: 40px/);
    expect(css).toMatch(/\.pb-qitem p \{[^}]*font-size: 17px[^}]*line-height: 1\.65[^}]*letter-spacing: 0[^}]*max-width: 34ch/);
  });
  it('usa `dots`', () => {
    expect(read('components/home/WhatWeDo.astro')).toMatch(/<Card dots class="pb-qitem"/);
  });
});

describe('Únete (cierre de Inicio)', () => {
  it('dos columnas: titular a la izquierda, texto y botón a la derecha', () => {
    expect(read('components/home/JoinCta.astro')).toMatch(/class="pb-joincta__side"/);
    const css = read('styles/join-cta.css');
    expect(css).toMatch(/\.pb-joincta__body \{[^}]*grid-template-columns: minmax\(0, 1\.3fr\) minmax\(0, 1fr\)/);
    expect(css).toMatch(/@media \(max-width: 960px\)[\s\S]*\.pb-joincta__body \{[^}]*grid-template-columns: minmax\(0, 1fr\)/);
  });
  it('el titular va a la izquierda y el texto con medida de 40ch', () => {
    const css = read('styles/join-cta.css');
    expect(css).toMatch(/\.pb-joincta__body h2 \{[^}]*text-align: left/);
    expect(css).toMatch(/\.pb-joincta__side p \{[^}]*max-width: 40ch/);
  });
});

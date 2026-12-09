// Sistema único de tarjetas: un borde, padding propio (28/24/20), radio 12 y nodos en las 4 esquinas.
import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');
const card = read('styles/card.css');

describe('tarjeta · escala única', () => {
  it('tokens de padding 28/24/20 y radio de hijos a sangre', () => {
    const t = read('styles/tokens.css');
    expect(t).toMatch(/--pb-card-pad-l:\s*28px/);
    expect(t).toMatch(/--pb-card-pad-m:\s*24px/);
    expect(t).toMatch(/--pb-card-pad-s:\s*20px/);
    expect(t).toMatch(/--pb-r-flush:\s*calc\(var\(--pb-r-card\) - 1px\)/);
  });

  it('sin marco concéntrico de 6 px: la base usa el token y hay variantes', () => {
    expect(card).toMatch(/\.pb-card \{[^}]*padding: var\(--pb-card-pad-m\)/);
    expect(card).not.toMatch(/padding: 6px/);
    expect(card).toMatch(/\.pb-card--l \{[^}]*var\(--pb-card-pad-l\)/);
    expect(card).toMatch(/\.pb-card--s \{[^}]*var\(--pb-card-pad-s\)/);
    expect(card).toMatch(/\.pb-card--flush \{[^}]*padding: 0/);
  });

  it('nadie usa ya el radio interior de 5 px', () => {
    const dir = new URL('../src/styles/', import.meta.url);
    for (const f of readdirSync(dir)) expect(readFileSync(new URL(f, dir), 'utf8'), f).not.toMatch(/--pb-r-inner/);
  });

  it('Card.astro acepta size y lo traduce a la variante', () => {
    const a = read('components/Card.astro');
    expect(a).toMatch(/size\?: 'l' \| 'm' \| 's' \| 'flush'/);
    expect(a).toMatch(/pb-card--\$\{size\}/);
  });
});

describe('tarjeta · un nodo por lado con posición variable', () => {
  it('uno por lado, centrados en el borde, con clamp lejos de las esquinas', () => {
    for (const rule of [
      /\.n1 \{[^}]*top: -4px;[^}]*left: clamp\(24px, var\(--na\)/,
      /\.n2 \{[^}]*right: -4px;[^}]*top: clamp\(24px, var\(--nb\)/,
      /\.n3 \{[^}]*bottom: -4px;[^}]*right: clamp\(24px, var\(--nc\)/,
      /\.n4 \{[^}]*left: -4px;[^}]*bottom: clamp\(24px, var\(--nd\)/,
    ])
      expect(card).toMatch(rule);
  });
  it('tres juegos de posiciones que rotan por nth-child', () => {
    expect(card).toMatch(/\.pb-card:nth-child\(3n \+ 2\) \{[^}]*--na:/);
    expect(card).toMatch(/\.pb-card:nth-child\(3n \+ 3\) \{[^}]*--na:/);
  });
});

describe('tarjeta · hoja opaca nítida con borde con luz', () => {
  it('va sobre el grano de página (z 11, bajo la barra z 20)', () => {
    expect(card).toMatch(/\.pb-card \{[^}]*z-index: 11/);
  });
  it('borde degradado sobre superficie opaca', () => {
    expect(card).toMatch(/\.pb-card \{[^}]*background: var\(--pb-card-fill\) padding-box, var\(--pb-card-rim\) border-box/);
  });
  it('las secciones de vidrio con tarjetas no atrapan la tarjeta bajo el grano', () => {
    const g = read('styles/glass.css');
    expect(g).toMatch(/\.pb-glass:has\(\.pb-card\) \{[^}]*isolation: auto/);
    expect(g).toMatch(/\.pb-glass:has\(\.pb-card\) \.pb-content \{[^}]*z-index: auto/);
  });
  it('sin vidrio ni filtros', () => {
    expect(card).not.toMatch(/backdrop-filter|[^-]filter:/);
  });
  it('el logo del pie brilla menos', () => {
    expect(read('styles/footer.css')).toMatch(/\.pb-lamp:hover \.lit \{[^}]*opacity: 0\.42/);
    expect(read('components/Footer.astro')).toMatch(/#EBE4D0/);
  });
});

describe('tarjeta · sin sobrescribir la superficie', () => {
  it('.pb-panel ya no pone su propia sombra', () => {
    expect(read('styles/next-event.css')).not.toMatch(/\.pb-panel \{[^}]*box-shadow/);
  });
  it('las filas, el equipo y Únete van a sangre y Qué hacemos usa padding grande', () => {
    expect(read('components/home/WhatWeDo.astro')).toMatch(/<Card nodes size="l" class="pb-qitem"/);
    expect(read('components/home/UpcomingEvents.astro')).toMatch(/<Card as="li" nodes size="flush" class="pb-rowcard"/);
    expect(read('components/team/MemberCard.astro')).toMatch(/<Card as="article" nodes size="flush" class="pb-mem"/);
    expect(read('components/home/JoinCta.astro')).toMatch(/<Card nodes size="flush" class="pb-joincta__panel"/);
  });
  it('la foto del equipo va inset (10px) con radio 8', () => {
    expect(read('styles/team.css')).toMatch(/\.pb-photo \{[^}]*margin: 10px 10px 0;[^}]*border-radius: var\(--pb-r-control\)/);
  });
});

// Sistema único de tarjetas: un borde, padding propio (28/24/20), radio 12 y nodos en las 4 esquinas.
import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');
const card = read('styles/card.css');

describe('tarjeta · escala única', () => {
  it('tokens de padding 28/24/20 (el radio de tarjeta ya no existe: el recorte es escalonado)', () => {
    const t = read('styles/tokens.css');
    expect(t).toMatch(/--pb-card-pad-l:\s*28px/);
    expect(t).toMatch(/--pb-card-pad-m:\s*24px/);
    expect(t).toMatch(/--pb-card-pad-s:\s*20px/);
    expect(t).not.toMatch(/--pb-r-card|--pb-r-flush/);
  });

  it('la base usa el token y hay variantes de tamaño', () => {
    expect(card).toMatch(/\.pb-card \{[^}]*padding: var\(--pb-card-pad-m\)/);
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

describe('tarjeta · hoja opaca sobre el grano', () => {
  it('va sobre el grano de página (z 11, bajo la barra z 20)', () => {
    expect(card).toMatch(/\.pb-card \{[^}]*z-index: 11/);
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
  it('las filas, el equipo y Únete van con padding propio y Qué hacemos usa padding grande', () => {
    expect(read('components/home/WhatWeDo.astro')).toMatch(/<Card flat size="l" class="pb-qitem"/);
    expect(read('components/home/UpcomingEvents.astro')).toMatch(/<Card as="li" flat size="flush" class="pb-rowcard"/);
    expect(read('components/team/MemberCard.astro')).toMatch(/<Card as="article" size="m" class="pb-mem"/);
    expect(read('components/home/JoinCta.astro')).toMatch(/<Card size="flush" class="pb-joincta__panel"/);
  });
});

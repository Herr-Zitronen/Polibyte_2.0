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

describe('tarjeta · nodos en las 4 esquinas', () => {
  it('cuatro esquinas a ras (−1px), sin porcentajes ni max()', () => {
    for (const rule of [
      /\.n1 \{[^}]*top: -1px;[^}]*left: -1px/,
      /\.n2 \{[^}]*top: -1px;[^}]*right: -1px/,
      /\.n3 \{[^}]*bottom: -1px;[^}]*right: -1px/,
      /\.n4 \{[^}]*bottom: -1px;[^}]*left: -1px/,
    ])
      expect(card).toMatch(rule);
    expect(card).not.toMatch(/max\(|--pb-n-gap|\d%/);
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
  it('la foto del equipo va a sangre arriba con radio superior heredado', () => {
    expect(read('styles/team.css')).toMatch(/\.pb-photo \{[^}]*border-radius: var\(--pb-r-flush\) var\(--pb-r-flush\) 0 0/);
    expect(read('styles/team.css')).toMatch(/\.pb-memb \{[^}]*padding: var\(--pb-card-pad-m\)/);
  });
});

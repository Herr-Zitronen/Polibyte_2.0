// WOR-200 ronda 3 · Zonas blancas con profundidad: tarjetas blancas con sombra en dos capas y nodos.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

describe('zonas blancas', () => {
  it('la tarjeta sobre claro es blanca con borde y sombra de tinta', () => {
    const c = read('styles/card.css');
    expect(c).toMatch(/\.pb-on-light \.pb-card \{[^}]*--pb-card-fill: #ffffff[^}]*--pb-card-edge: var\(--pb-ink\)[^}]*--pb-card-cast: var\(--pb-ink\)/);
  });
  it('Qué hacemos, Pasos y Docente usan tarjetas E', () => {
    expect(read('components/home/WhatWeDo.astro')).toMatch(/<Card flat size="l" class="pb-qitem"/);
    expect(read('components/home/WhatWeDo.astro')).toMatch(/class="pb-wwd pb-on-light"/);
    expect(read('components/join/JoinSteps.astro')).toMatch(/<Card as="li" flat=\{i !== steps\.length - 1\} size="flush" class="pb-step"/);
    expect(read('components/team/Tutor.astro')).toMatch(/<Card class="pb-tutor"/);
  });
  it('el calendario del archivo también va en tarjetas', () => {
    expect(read('components/events/Calendar.astro')).toMatch(/<Card /);
  });
});

describe('regresiones en claro', () => {
  it('la tarjeta activa sobre claro sigue siendo blanca (texto oscuro legible)', () => {
    expect(read('styles/card.css')).not.toMatch(/\.pb-on-light \.pb-card\.is-active \{[^}]*--pb-card-fill/);
  });
  it('los hijos del paso llevan el padding del paso', () => {
    expect(read('styles/join.css')).toMatch(/\.pb-step > \* \{ padding-block: var\(--pb-card-pad-m\); \}/);
  });
});

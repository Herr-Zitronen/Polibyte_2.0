// WOR-200 ronda 3 · Zonas blancas con profundidad: tarjetas blancas con sombra en dos capas y nodos.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

describe('zonas blancas', () => {
  it('la tarjeta sobre claro es papel en relieve: luz interior y dos sombras', () => {
    const c = read('styles/card.css');
    expect(c).toMatch(/:where\(\.pb-on-light \.pb-card\) \{[^}]*background: #fbfcfe[^}]*box-shadow: inset 0 1px 0 #ffffff,[^;]*,[^;]*;/);
  });
  it('Qué hacemos, Pasos y Docente usan tarjetas con nodos', () => {
    expect(read('components/home/WhatWeDo.astro')).toMatch(/<Card nodes class="pb-qitem"/);
    expect(read('components/home/WhatWeDo.astro')).toMatch(/class="pb-wwd pb-on-light"/);
    expect(read('components/join/JoinSteps.astro')).toMatch(/<Card as="li" nodes class="pb-step"/);
    expect(read('components/team/Tutor.astro')).toMatch(/<Card nodes class="pb-tutor"/);
  });
  it('el calendario del archivo también va en tarjetas', () => {
    expect(read('components/events/Calendar.astro')).toMatch(/<Card /);
  });
});

describe('regresiones en claro', () => {
  it('la tarjeta activa sobre claro sigue siendo blanca (texto oscuro legible)', () => {
    expect(read('styles/card.css')).toMatch(/\.pb-on-light \.pb-card\.is-active \{[^}]*background: #ffffff/);
  });
  it('los nodos no heredan el padding de los hijos del paso', () => {
    expect(read('styles/join.css')).toMatch(/\.pb-step > :not\(\.pb-card__n\) \{/);
  });
});

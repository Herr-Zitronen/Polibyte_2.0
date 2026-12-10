// WOR-200 ronda 3 · Cada evento de Inicio es una tarjeta (Card con nodos), no una fila de marco con cruces.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

describe('ronda 3 · filas de Próximos eventos', () => {
  const astro = read('components/home/UpcomingEvents.astro');
  const css = read('styles/upcoming.css');
  it('cada evento va en un Card plano que contiene el botón de la fila', () => {
    expect(astro).toMatch(/<Card as="li" flat size="flush" class="pb-rowcard"/);
    expect(astro).toMatch(/<button type="button" class:list=\{\['pb-row'/);
  });
  it('sin marco de líneas ni cruces alrededor de la lista', () => {
    expect(astro).not.toMatch(/FrameCrosses/);
    expect(css).not.toMatch(/\.pb-rows \{[^}]*border-(top|bottom)/);
  });
  it('el botón de la fila es recto y la tarjeta activa se marca con :has(.sel)', () => {
    expect(css).toMatch(/\.pb-row \{[^}]*border-radius: 0/);
    expect(css).toMatch(/\.pb-rowcard:has\(\.pb-row\.sel\)/);
  });
  it('Card admite li y el tag de lista es ul', () => {
    expect(astro).toMatch(/<ul class="pb-rows"/);
  });
});

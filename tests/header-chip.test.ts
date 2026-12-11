// Chip del próximo evento en la barra (Joel, 2026-12-10): con un título largo ("IEEE TechX Consejo Andino
// Sustainability") crecía hasta pisar el menú. Ahora ocupa como mucho la mitad de su columna y el título se corta con "…".
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');
const css = read('styles/header.css');
const chip = read('components/HeaderChip.astro');

describe('chip del próximo evento', () => {
  it('el bloque de la derecha ocupa su columna (no se sale hacia el menú)', () => {
    expect(css).toMatch(/\.pb-right \{[^}]*justify-self: stretch;[^}]*justify-content: flex-end;[^}]*min-width: 0;/);
  });

  it('el chip encoge hasta la mitad de la columna como máximo', () => {
    expect(css).toMatch(/\.pb-chip \{[^}]*flex: 0 1 auto;[^}]*min-width: 0;[^}]*max-width: 50%;/);
  });

  it('el título va en su propio span y se corta con puntos suspensivos; Pac y días no encogen', () => {
    expect(chip).toMatch(/<span class="pb-chip-t">\{title\}<\/span>/);
    expect(css).toMatch(/\.pb-chip-t \{[^}]*min-width: 0;[^}]*overflow: hidden;[^}]*text-overflow: ellipsis;/);
    expect(css).toMatch(/\.pb-chip > :not\(\.pb-chip-t\) \{[^}]*flex: none;/);
  });
});

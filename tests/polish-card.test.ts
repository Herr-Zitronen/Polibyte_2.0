// WOR-200 · Tarjeta del sitio (ahora E): la usan los pasos y se apila sin aislarse del grano de página.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

describe('WOR-200 · tarjeta', () => {
  it('la usan los pasos de Unirme', () => {
    expect(read('components/join/JoinSteps.astro')).toMatch(/<Card[\s\S]*as="li"/);
  });
  it('sin esquina continua (squircle): el recorte es escalonado', () => {
    expect(read('styles/card.css')).not.toMatch(/squircle/);
  });
});

describe('WOR-200 · la tarjeta sube sobre el grano de página', () => {
  it('z 11 (bajo la barra z 20) y fija su propio contexto para que la sombra quede detrás de la hoja', () => {
    expect(read('styles/card.css')).toMatch(/\.pb-card \{[^}]*z-index: 11[^}]*\}/);
    expect(read('styles/card.css')).toMatch(/\.pb-card \{[^}]*isolation: isolate/);
  });
});

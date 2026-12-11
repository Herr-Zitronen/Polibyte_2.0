// WOR-200 · Unirme: un solo botón de formulario y "Volver al inicio" centrado.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

it('los pasos no repiten el botón del formulario y centran la vuelta al inicio', () => {
  expect(read('components/join/JoinSteps.astro')).not.toMatch(/Llenar formulario de ingreso|formUrl/);
  expect(read('styles/join.css')).toMatch(/\.pb-join-steps__actions\s*\{[^}]*justify-content:\s*center/);
});

describe('WOR-200 · pasos en pantalla estrecha', () => {
  it('la columna del número se ajusta a su ancho (no se monta sobre el título a 390 px)', () => {
    const css = readFileSync(new URL('../src/styles/join.css', import.meta.url), 'utf8');
    expect(css).toMatch(/\.pb-step \{ grid-template-columns: auto minmax\(0, 1fr\); gap: 12px; \}/);
    expect(css).toMatch(/\.pb-stepn \{ font-size: 24px; \}/);
  });
});

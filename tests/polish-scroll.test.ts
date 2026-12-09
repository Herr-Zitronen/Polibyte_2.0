// WOR-200 · Scroll: apariciones cortas, sin barrido infinito en las filas e inercia más ágil.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

describe('WOR-200 · scroll', () => {
  it('las apariciones suben 24 px y terminan antes', () => {
    const css = read('styles/transitions.css');
    expect(css).toMatch(/animation-range: entry 0% cover 16%/);
    expect(css).toMatch(/from \{ opacity: 0; transform: translateY\(24px\); \}/);
  });
});

it('la fila seleccionada ya no tiene barrido infinito', () => {
  expect(read('styles/upcoming.css')).not.toMatch(/pb-row-sweep/);
});

it('Lenis responde antes que por defecto (lerp 0.14)', () => {
  expect(read('scripts/lenis.ts')).toMatch(/lerp: 0\.14/);
});

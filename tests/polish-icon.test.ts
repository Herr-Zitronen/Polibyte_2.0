// WOR-200 · El chip de sección es la consola del botón "Ver eventos"; solo la Directiva usa el procesador.
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

it('SectionChip dibuja la consola por defecto y un procesador (icon="cpu") solo para la Directiva', () => {
  const svg = readFileSync(new URL('../src/components/SectionChip.astro', import.meta.url), 'utf8');
  expect(svg).toMatch(/width="34" height="34"/);
  expect(svg).toContain('M10 13l6 4-6 4M19 23h6');
  expect(svg.match(/<rect/g)).toHaveLength(3); // consola (1) + procesador (2)
});

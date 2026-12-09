// WOR-200 · El chip de sección es la consola del botón "Ver eventos".
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

it('SectionChip dibuja una consola de 34×34, no un procesador', () => {
  const svg = readFileSync(new URL('../src/components/SectionChip.astro', import.meta.url), 'utf8');
  expect(svg).toMatch(/width="34" height="34"/);
  expect(svg.match(/<rect/g)).toHaveLength(1);
  expect(svg).toContain('M10 13l6 4-6 4M19 23h6');
});

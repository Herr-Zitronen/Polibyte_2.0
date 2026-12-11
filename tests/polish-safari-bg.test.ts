// Safari iOS · franja de color al colapsar o mostrar la barra inferior.
// Mientras la barra se anima, Safari pinta la zona descubierta con el color del lienzo (el fondo de <html>) y
// el grano fijo conserva por un momento el alto del viewport chico. El lienzo debe ser del color del pie
// (lo último de cada página) y el grano debe cubrir el viewport grande.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

describe('continuidad de fondo en Safari iOS', () => {
  it('el lienzo (html) tiene el color del pie, no hereda el de body', () => {
    expect(read('styles/global.css')).toMatch(/html \{[^}]*background(-color)?: var\(--pb-navy-950\)/);
    expect(read('styles/footer.css')).toMatch(/\.pb-foot \{[^}]*background: (#0d1438|var\(--pb-navy-950\))/i);
  });

  it('el grano fijo cubre el viewport grande, no el chico', () => {
    const rule = read('styles/glass.css').match(/\.pb-grain--page\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(rule).toMatch(/height:\s*100lvh/);
    expect(rule).toMatch(/inset:\s*0 0 auto/);
  });
});

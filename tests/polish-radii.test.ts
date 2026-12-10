// WOR-200 · Radios concéntricos: interior = exterior − (borde + padding). Los valores salen de tokens.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const DIR = join(import.meta.dirname, '../src/styles');
const read = (f: string) => readFileSync(join(DIR, f), 'utf8');

describe('WOR-200 · radios', () => {
  it('el botón primario es concéntrico en sus dos tamaños', () => {
    const css = read('buttons.css');
    expect(read('tokens.css')).toMatch(/--pb-r-control:\s*8px/);
    expect(css).toMatch(/\.pb-b1__box \{[^}]*border-radius:\s*calc\(var\(--pb-r-control\) - 5px\)/); // borde 1 + padding 4
    expect(css).toMatch(/\.pb-b1\.sm \.pb-b1__box \{[^}]*border-radius:\s*calc\(var\(--pb-r-control\) - 4px\)/); // 1 + 3
  });

  it('ningún radio de control suelto en px', () => {
    const loose = readdirSync(DIR).filter((f) => f !== 'showcase.css' && /border-radius:\s*[3-9]px/.test(read(f)));
    expect(loose).toEqual([]);
  });
});

it('las pestañas redondean solo sus extremos', () => {
  expect(read('tabs.css')).toMatch(/\.pb-tab:first-child \{[^}]*var\(--pb-r-control\)/);
});

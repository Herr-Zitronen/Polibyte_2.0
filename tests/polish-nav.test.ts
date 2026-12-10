// WOR-200 · Barra y menú sin numeración ni flechas; enlaces legibles.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

describe('WOR-200 · barra', () => {
  it('ni números ni flechas en la barra y el menú móvil', () => {
    for (const f of ['src/components/Header.astro', 'src/components/MobileMenu.astro'])
      expect(read(f)).not.toMatch(/pb-n\b|pb-arr|↗/);
  });

  it('enlaces de 16 px y peso 600', () => {
    const nav = /\.pb-nav \{([^}]*)\}/.exec(read('src/styles/header.css'))![1];
    expect(nav).toMatch(/font-size:\s*16px/);
    expect(nav).toMatch(/font-weight:\s*600/);
  });
});

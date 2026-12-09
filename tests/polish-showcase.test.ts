// WOR-200 · Vitrina simétrica: panel y tarjeta comparten retícula, margen y marco.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

describe('WOR-200 · vitrina', () => {
  const css = read('styles/showcase.css');

  it('las mismas columnas en el panel y en la tarjeta horizontal', () => {
    expect(css).toMatch(/\.pb-feat,\s*\.pb-pgrid2\.is-one \.pb-pcard \{[^}]*grid-template-columns: minmax\(0, 1\.25fr\) minmax\(0, 1fr\)/);
  });

  it('ambos son Card y el marco usa el radio interior', () => {
    const astro = read('components/events/Showcase.astro');
    expect(astro).toMatch(/<Card as="article" nodes size="flush" class="pb-feat"/);
    expect(astro).toMatch(/<Card as="article" nodes size="flush" class="pb-pcard"/);
    expect(css).toMatch(/\.pb-browser \{[^}]*border-radius: var\(--pb-r-control/);
  });
});

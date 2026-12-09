// WOR-200 · Tarjeta del sitio: borde suave y radios concéntricos (exterior − 8 = interior).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

describe('WOR-200 · tarjeta', () => {
  it('borde tenue (≤ 12 % de opacidad) y radio interior concéntrico', () => {
    expect(read('styles/tokens.css')).toMatch(/--pb-card-line: rgba\(242, 244, 250, 0\.1\)/);
    const css = read('styles/card.css');
    expect(css).toMatch(/\.pb-card \{[^}]*--pb-r-inner: calc\(var\(--pb-r-card\) - 7px\)[^}]*padding: 6px/);
  });

  it('radio 12 px sin esquina continua que lo agrande', () => {
    expect(read('styles/tokens.css')).toMatch(/--pb-r-card:\s*12px/);
    expect(read('styles/card.css')).not.toMatch(/squircle/);
  });

  it('la usan los pasos de Unirme', () => {
    expect(read('components/join/JoinSteps.astro')).toMatch(/<Card[\s\S]*as="li"/);
  });
});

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

  it('radio 28 px sin esquina continua que lo agrande', () => {
    expect(read('styles/tokens.css')).toMatch(/--pb-r-card:\s*28px/);
    expect(read('styles/card.css')).not.toMatch(/squircle/);
  });

  it('la usan los pasos de Unirme', () => {
    expect(read('components/join/JoinSteps.astro')).toMatch(/<Card[\s\S]*as="li"/);
  });
});

describe('WOR-200 · concentricidad dentro de la tarjeta', () => {
  it('la foto de la directiva usa el radio interior de su tarjeta', () => {
    expect(read('styles/team.css')).toMatch(/\.pb-photo \{[^}]*border-radius: var\(--pb-r-inner\)/);
  });
});

describe('WOR-200 · sin aislamiento de apilamiento en la tarjeta', () => {
  it('la tarjeta no aísla: las capturas (z 11) siguen sobre el grano de página', () => {
    expect(read('styles/card.css')).not.toMatch(/isolation:/);
  });
  it('la vitrina usa la misma separación de 6 px que el padding de la tarjeta', () => {
    const css = read('styles/showcase.css');
    expect(css).not.toMatch(/gap: 7px/);
    expect(read('styles/tabs.css')).toMatch(/\.pb-featL > \.pb-tabs \{\s*padding: 6px 0 0 6px/);
  });
});

// Zonas seguras de iPhone (Dynamic Island, indicador de inicio, muesca en horizontal). env(safe-area-inset-*) solo
// tiene valor con viewport-fit=cover; en escritorio y en casi todo Android vale 0, así que ahí nada cambia.
// Ningún fondo nuevo: el desenfoque de la barra y el lienzo navy de <html> cubren esas zonas.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');
const header = read('styles/header.css');
const menu = read('styles/mobile-menu.css');
const footer = read('styles/footer.css');

describe('zonas seguras', () => {
  it('el viewport cubre toda la pantalla (viewport-fit=cover)', () => {
    expect(read('layouts/Base.astro')).toMatch(/<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" \/>/);
  });

  it('la barra baja bajo la Dynamic Island: 16 px (12 en celular) más el inset superior', () => {
    expect(header).toMatch(/\.pb-bar-in \{[^}]*padding: calc\(16px \+ env\(safe-area-inset-top\)\) var\(--pb-gutter-r\) 16px var\(--pb-gutter-l\);/);
    expect(header).toMatch(/@media \(max-width: 820px\) \{\s*\.pb-bar-in \{[^}]*padding-top: calc\(12px \+ env\(safe-area-inset-top\)\);\s*padding-bottom: 12px;/);
  });

  it('el desenfoque de la barra llega hasta arriba (detrás de la hora), sin fondo nuevo', () => {
    expect(header).toMatch(/\.pb-blur \{[^}]*height: calc\(92px \+ env\(safe-area-inset-top\)\);/);
  });

  it('el menú móvil respeta la isla arriba y el indicador abajo', () => {
    expect(menu).toMatch(/\.pb-sheet__top \{[^}]*padding: calc\(12px \+ env\(safe-area-inset-top\)\) var\(--pb-gutter-r\) 12px var\(--pb-gutter-l\);/);
    expect(menu).toMatch(/\.pb-sheet__cta \{[^}]*padding: 24px var\(--pb-gutter-r\) calc\(32px \+ env\(safe-area-inset-bottom\)\) var\(--pb-gutter-l\);/);
  });

  it('el pie deja aire sobre el indicador; los 24 px extra solo en táctil', () => {
    expect(footer).toMatch(/\.pb-foot \{[^}]*padding-bottom: env\(safe-area-inset-bottom\);/);
    expect(footer).toMatch(/@media \(hover: none\), \(pointer: coarse\) \{\s*\.pb-foot \{\s*padding-bottom: calc\(24px \+ env\(safe-area-inset-bottom\)\);/);
  });

  it('los márgenes laterales nunca quedan bajo la muesca en horizontal', () => {
    const tokens = read('styles/tokens.css');
    expect(tokens).toMatch(/--pb-gutter-l: max\(var\(--pb-gutter\), env\(safe-area-inset-left\)\);/);
    expect(tokens).toMatch(/--pb-gutter-r: max\(var\(--pb-gutter\), env\(safe-area-inset-right\)\);/);
    expect(read('styles/global.css')).toMatch(/\.pb-container \{[^}]*padding-inline: var\(--pb-gutter-l\) var\(--pb-gutter-r\);/);
  });

  it('no se agrega ningún fondo sólido en las zonas seguras', () => {
    for (const css of [header, footer]) expect(css).not.toMatch(/safe-area-inset[^;]*;[^}]*background/);
  });
});

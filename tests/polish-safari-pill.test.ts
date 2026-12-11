// Safari 26 (iOS): la barra inferior es una píldora de vidrio que difumina lo que hay detrás, salvo que haya un
// elemento fijo pegado al borde inferior: entonces Safari lo toma por una barra propia de la página y pinta
// esa zona sólida. El grano de página era ese elemento. En táctil se pega al documento (se desplaza con él);
// con cursor sigue fijo a la ventana (F12).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');
const glass = read('styles/glass.css');
const touch = glass.match(/@media \(hover: none\), \(pointer: coarse\) \{([\s\S]*?)\n\}/)?.[1] ?? '';

describe('píldora translúcida de Safari iOS', () => {
  it('con cursor, el grano sigue fijo a la ventana', () => {
    expect(glass).toMatch(/\.pb-grain--page \{[^}]*position: fixed/);
  });

  it('en táctil, el grano cubre el documento y no es un elemento fijo', () => {
    expect(touch).toMatch(/body \{\s*position: relative;/);
    expect(touch).toMatch(/\.pb-grain--page \{[^}]*position: absolute;[^}]*inset: 0;[^}]*height: auto;/);
  });

  it('en táctil no se captura como grupo propio en la transición (sería una captura del alto de la página)', () => {
    expect(touch).toMatch(/\.pb-grain--page \{[^}]*view-transition-name: none;/);
  });

  // viewport-fit=cover llegó después, por las zonas seguras (tests/polish-safe-area.test.ts); el theme-color sigue igual.
  it('el theme-color sigue siendo uno solo (Safari 26 no lo usa para la barra; Chrome Android sí)', () => {
    expect(read('components/Seo.astro')).toMatch(/<meta name="theme-color" content="#1A2C78" \/>/);
  });

  it('en táctil no hay transición entre páginas (su capa fija dejaba sólida la píldora)', () => {
    // Era lo único distinto entre la primera carga (píldora translúcida) y llegar con un clic (bloque azul).
    // Quitar el fondo de ::view-transition no bastó (#63): la capa de la transición y sus capturas siguen siendo
    // una superposición fija a pantalla completa que toca el borde inferior durante 1,2 s.
    const vt = read('styles/transitions.css');
    const touchVt = vt.match(/@media \(hover: none\), \(pointer: coarse\) \{([\s\S]*?)\n\}/)?.[1] ?? '';
    expect(touchVt).toMatch(/@view-transition \{\s*navigation: none;\s*\}/);
    expect(touchVt).not.toMatch(/::view-transition \{/);
    // Con cursor se mantiene el oscurecido sobre el azul marino.
    expect(vt).toMatch(/^::view-transition \{\s*background: var\(--pb-navy-950\);/m);
  });
});

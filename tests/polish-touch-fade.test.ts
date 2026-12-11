// Safari 26 (iOS): sin transición de vista en táctil (su capa fija dejaba sólida la píldora de la barra), el
// oscurecido entre páginas se hace con una capa del documento (no fija): la vieja baja al azul marino y la nueva
// sube desde él. Con cursor sigue la transición de vista de siempre.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');
const css = read('styles/transitions.css');
const base = read('layouts/Base.astro');
const script = read('scripts/page-fade.ts');
const TOUCH = '(hover: none), (pointer: coarse)';

describe('oscurecido entre páginas en táctil', () => {
  const layer = css.match(/:is\(html\.pb-fade-out, html\.pb-fade-in\) body::before \{([^}]*)\}/)?.[1] ?? '';

  // Con 100lvh quedaba una franja sin cubrir abajo en iOS 26 (la página sigue tras la barra flotante de Safari).
  // Ahora va de una pantalla por encima de la vista hasta el final del documento: cubre cualquier alto de pantalla
  // y no alarga la página (bottom: 0, sin alto fijo).
  it('la capa es del documento y cubre desde encima de la vista hasta el final, nunca fija', () => {
    expect(layer).toMatch(/position: absolute;/);
    expect(layer).toMatch(/top: max\(0px, calc\(var\(--pb-fade-top, 0px\) - 100lvh\)\);/);
    expect(layer).toMatch(/bottom: 0;/);
    expect(layer).not.toMatch(/height:/);
    expect(layer).not.toMatch(/fixed/);
    expect(layer).toMatch(/background: var\(--pb-navy-950\);/);
    expect(layer).toMatch(/pointer-events: none;/);
  });

  it('sobre el grano y las tarjetas (z 11), bajo la barra (z 20)', () => {
    const z = Number(layer.match(/z-index: (\d+);/)?.[1]);
    expect(z).toBeGreaterThan(11);
    expect(z).toBeLessThan(20);
  });

  it('los mismos tiempos que en escritorio: baja en 400 ms, se queda 100 y sube en 700', () => {
    expect(css).toMatch(/html\.pb-fade-out body::before \{\s*animation: pb-fade-cover 400ms cubic-bezier\(0\.4, 0, 1, 1\) both;/);
    expect(css).toMatch(/html\.pb-fade-in body::before \{\s*animation: pb-fade-reveal 700ms cubic-bezier\(0\.22, 1, 0\.36, 1\) both;/);
    expect(script).toMatch(/FADE_OUT_MS = 500/);
    // Los 100 ms en azul: pb-vt-wait pausa la subida (y las entradas) al llegar.
    expect(base).toMatch(/setTimeout\(\(\) => root\.classList\.remove\('pb-vt-wait'\), 100\)/);
  });

  it('solo anima opacity', () => {
    for (const name of ['pb-fade-cover', 'pb-fade-reveal']) {
      const body = css.match(new RegExp(`@keyframes ${name} \\{([^}]*\\})\\s*\\}`))?.[1] ?? '';
      expect(body).toMatch(/opacity/);
      expect(body).not.toMatch(/transform|filter/);
    }
  });

  it('con movimiento reducido no hay capa (y el JS ni se activa)', () => {
    const reduced = css.slice(css.lastIndexOf('@media (prefers-reduced-motion: reduce)'));
    expect(reduced).toMatch(/body::before \{\s*display: none;/);
    expect(script).toMatch(/prefers-reduced-motion: reduce/);
  });

  it('táctil exactamente igual que el CSS que apaga la transición de vista', () => {
    expect(css).toContain(`@media ${TOUCH} {\n  @view-transition {\n    navigation: none;`);
    expect(script).toContain(`'${TOUCH}'`);
    expect(base).toContain(`'${TOUCH}'`);
  });

  it('las E2E (navegador automatizado) navegan sin esperar el oscurecido', () => {
    expect(script).toMatch(/navigator\.webdriver/);
  });

  it('al volver atrás (bfcache) la página no queda tapada', () => {
    expect(script).toMatch(/pageshow/);
    expect(script).toMatch(/persisted/);
    expect(script).toMatch(/classList\.remove\('pb-fade-out'\)/);
  });

  it('la página nueva llega tapada desde el primer pintado (script en línea del <head>)', () => {
    expect(base).toMatch(/sessionStorage\.getItem\('pb-fade'\)/);
    expect(base).toMatch(/sessionStorage\.removeItem\('pb-fade'\)/);
    expect(base).toMatch(/classList\.add\('pb-vt-nav', 'pb-vt-wait', 'pb-fade-in'\)/);
    // Chrome Android pre-renderiza al tocar, antes del clic: se decide al activarse.
    expect(base).toMatch(/document\.prerendering[\s\S]*prerenderingchange[\s\S]*pb-fade/);
  });
});

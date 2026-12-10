// Transición entre páginas oscura (decisión de Joel, 2026-12-10): View Transitions nativas entre documentos.
// La vieja baja al azul marino en 400 ms (ease-in), se queda 100 ms y la nueva sube en 700 ms con
// cubic-bezier(0.22, 1, 0.36, 1). La barra (pb-header), el subrayado (pb-navcur) y el grano quedan encima, quietos.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');
const css = read('styles/transitions.css');

describe('transición oscura entre páginas', () => {
  it('sigue siendo nativa, sin ClientRouter', () => {
    expect(css).toMatch(/@view-transition \{\s*navigation: auto;/);
    expect(read('layouts/Base.astro')).not.toMatch(/ClientRouter|astro:transitions/);
  });

  it('el fondo de la transición es el azul marino del sitio, no negro', () => {
    expect(css).toMatch(/::view-transition \{[^}]*background(-color)?: var\(--pb-navy-950\)/);
  });

  it('salida: 400 ms con ease-in hasta opacidad 0', () => {
    expect(css).toMatch(/::view-transition-old\(root\) \{[^}]*animation: pb-vt-out 400ms cubic-bezier\(0\.4, 0, 1, 1\) both/);
    expect(css).toMatch(/@keyframes pb-vt-out \{\s*to \{ opacity: 0; \}/);
  });

  it('entrada: 700 ms con (0.22, 1, 0.36, 1) tras 500 ms (400 de salida + 100 en azul)', () => {
    expect(css).toMatch(/::view-transition-new\(root\) \{[^}]*animation: pb-vt-in 700ms cubic-bezier\(0\.22, 1, 0\.36, 1\) 500ms both/);
  });

  it('el título viajero dura lo mismo que la transición completa', () => {
    expect(css).toMatch(/::view-transition-group\(pb-evtitle\) \{[^}]*animation-duration: 1200ms/);
  });

  it('la página nueva no corre sus entradas mientras está tapada', () => {
    expect(read('layouts/Base.astro')).toMatch(/pb-vt-wait/);
    expect(css).toMatch(/\.pb-vt-wait \*/);
  });

  it('movimiento reducido: sin animación y sin el fondo azul', () => {
    const tail = css.slice(css.lastIndexOf('@media (prefers-reduced-motion: reduce)'));
    expect(tail).toMatch(/::view-transition \{[^}]*background: none/);
    expect(tail).toMatch(/::view-transition-new\(\*\) \{[^}]*animation: none !important/);
  });
});

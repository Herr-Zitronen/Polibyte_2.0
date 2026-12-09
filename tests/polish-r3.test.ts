// WOR-200 ronda 3 · Decisiones de Joel: fondo sólido de tarjetas, etiquetas a 8 px, indicador en bucle,
// transición por cruce directo y precarga.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

describe('fondo de tarjetas', () => {
  it('la tarjeta base es un sólido en relieve con luz superior (sin vidrio ni blur)', () => {
    expect(read('styles/card.css')).toMatch(/:where\(\.pb-card\) \{[^}]*background: #16257a[^}]*inset 0 1px 0/);
    expect(read('styles/card.css')).not.toMatch(/backdrop-filter/);
  });
  it('ninguna tarjeta se pinta con su propio fondo translúcido', () => {
    for (const f of ['styles/join.css', 'styles/join-cta.css', 'styles/event-detail.css', 'styles/team.css', 'styles/next-event.css'])
      expect(read(f), f).not.toMatch(/\.(pb-join-form|pb-joincta__panel|pb-dfacts|pb-dreg__panel|pb-mem|pb-panel)\s*\{[^}]*background:\s*(rgba|linear-gradient)/);
  });
});

describe('etiquetas a 8 px', () => {
  it('tipo, par, estado, tecnología y chip usan el radio de control', () => {
    const t = read('styles/tags.css');
    expect(t).toMatch(/\.pb-tag \{[^}]*border-radius: var\(--pb-r-control\)/);
    expect(t).toMatch(/\.pb-tag\.pill \{[^}]*border-radius: var\(--pb-r-control\)/);
    expect(t).toMatch(/\.pb-st \{[^}]*border-radius: var\(--pb-r-control\)/);
    expect(t).not.toMatch(/999px/);
    expect(read('styles/showcase.css')).toMatch(/\.pb-tech \{[^}]*border-radius: var\(--pb-r-control\)/);
  });
});

describe('indicador en bucle', () => {
  const t = read('styles/tags.css');
  it('dos mitades que entran, se quedan y salen (3.2 s, en pasos)', () => {
    expect(t).toMatch(/\.pb-dot::before,\s*\.pb-dot::after \{[^}]*animation: pb-arm[AB]? 3\.2s steps\(4\) infinite/s);
  });
  it('se pausa fuera de pantalla y queda fijo con movimiento reducido', () => {
    expect(t).toMatch(/\[data-fx\]\.is-off \.pb-dot::before/);
    expect(t.slice(t.lastIndexOf('prefers-reduced-motion'))).toMatch(/\.pb-dot::before/);
  });
});

describe('transición entre páginas', () => {
  it('la página vieja no se funde a 0; la nueva entra encima', () => {
    const c = read('styles/transitions.css');
    expect(c).toMatch(/::view-transition-old\(root\) \{\s*animation: none;/);
    expect(c).toMatch(/::view-transition-new\(root\) \{\s*animation: pb-vt-in 0\.2s/);
  });
  it('precarga al pasar el cursor con speculation rules, sin JavaScript', () => {
    expect(read('layouts/Base.astro')).toMatch(/type="speculationrules"/);
    expect(read('layouts/Base.astro')).toMatch(/prefetch: \[\{ where: INTERNAL, eagerness: 'moderate' \}\]/);
  });
});

// Tarjeta E (diseño final): borde de 2 px, esquinas escalonadas, sombra sólida de un paso; plana en listas.
// Espaciado: el padding es de la tarjeta y los hijos siempre quedan inset (nada pegado al borde).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const SRC = new URL('../src/', import.meta.url);
const read = (p: string) => readFileSync(new URL(p, SRC), 'utf8');
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const f = join(dir, n);
    return statSync(f).isDirectory() ? walk(f) : [f];
  });
const rule = (css: string, sel: string) => {
  const i = css.indexOf(`${sel} {`);
  return i < 0 ? '' : css.slice(i, css.indexOf('\n}', i) + 2);
};

describe('tarjeta E · card.css', () => {
  const css = () => read('styles/card.css');
  it('borde de 2 px, hoja opaca y sobre el grano', () => {
    const r = rule(css(), '.pb-card');
    expect(r).toMatch(/border: 2px solid var\(--pb-card-edge\)/);
    expect(r).toMatch(/background: var\(--pb-card-fill\)/);
    expect(r).toMatch(/z-index: 11/);
    expect(r).toMatch(/isolation: isolate/);
    expect(r).not.toMatch(/border-radius/);
  });
  it('esquinas escalonadas de 8 px con la sombra dentro de la silueta', () => {
    const c = css();
    expect(c).toMatch(/--pb-shape-up: polygon\(/);
    expect(c).toMatch(/--pb-shape-up:[^;]*calc\(100% \+ var\(--sh\)\)/);
    expect(rule(c, '.pb-card')).toMatch(/--s: 8px/);
    expect(rule(c, '.pb-card')).toMatch(/--sh: 8px/);
    expect(rule(c, '.pb-card')).toMatch(/clip-path: var\(--pb-shape\)/);
  });
  it('la sombra es un pseudoelemento en L que no tapa la hoja', () => {
    const r = rule(css(), '.pb-card::after');
    expect(r).toMatch(/background: var\(--pb-card-cast\)/);
    expect(r).toMatch(/z-index: -1/);
    expect(r).toMatch(/clip-path: polygon\(/);
  });
  it('lista (flat): la misma silueta a escala menor, con sombra de 4 px (nunca sin profundidad)', () => {
    const r = rule(css(), '.pb-card--flat');
    expect(r).toMatch(/--s: 4px/);
    expect(r).toMatch(/--sh: 4px/);
    expect(r).not.toMatch(/--sh: 0/);
    expect(r).not.toMatch(/--pb-shape: var\(--pb-shape-flat\)/);
  });
  it('zona clara: hoja blanca con borde y sombra de tinta', () => {
    const r = rule(css(), '.pb-on-light .pb-card');
    expect(r).toMatch(/--pb-card-fill: #ffffff/);
    expect(r).toMatch(/--pb-card-edge: var\(--pb-ink\)/);
    expect(r).toMatch(/--pb-card-cast: var\(--pb-ink\)/);
  });
  it('sin nodos, sin degradado de borde, sin radio y sin filtros', () => {
    const c = css();
    expect(c).not.toMatch(/pb-card__n|has-nodes|--pb-card-rim|border-radius: [1-9]|backdrop-filter|[^-]filter:/);
  });
  it('los escalonados de los hijos son de 4 px (concéntricos con los 8 px de la tarjeta)', () => {
    expect(css()).toMatch(/\.pb-step4 \{[^}]*--s: 4px/);
  });
  it('dentro de la tarjeta los chips y los botones son cuadrados', () => {
    const c = css();
    expect(c).toMatch(/\.pb-card :is\(\.pb-tag, \.pb-tech, \.pb-st, \.pb-b1, \.pb-b1__box, \.pb-b2\) \{[^}]*border-radius: 0/);
  });
});

describe('tarjeta E · Card.astro', () => {
  const a = () => read('components/Card.astro');
  it('acepta flat y ya no dibuja nodos', () => {
    expect(a()).toMatch(/flat\?: boolean/);
    expect(a()).toMatch(/flat && 'pb-card--flat'/);
    expect(a()).not.toMatch(/nodes|pb-card__n/);
  });
  it('toda tarjeta avisa su visibilidad (pausa el comecocos fuera de pantalla)', () => {
    expect(a()).toMatch(/data-fx/);
    expect(a()).not.toMatch(/data-fx=\{nodes/);
  });
  it('nadie pasa ya nodes a Card', () => {
    const offenders = walk(fileURLToPath(SRC))
      .filter((f) => /\.astro$/.test(f))
      .filter((f) => /<Card\b[^>]*\bnodes\b/.test(readFileSync(f, 'utf8')));
    expect(offenders).toEqual([]);
  });
});

describe('tarjeta E · qué es de lista (4 px) y qué se eleva (8 px)', () => {
  it('Qué hacemos, filas de eventos y pasos no activos van planos', () => {
    expect(read('components/home/WhatWeDo.astro').match(/<Card flat size="l"/g)).toHaveLength(3);
    expect(read('components/home/UpcomingEvents.astro')).toMatch(/<Card as="li" flat size="flush" class="pb-rowcard"/);
    expect(read('components/join/JoinSteps.astro')).toMatch(/<Card as="li" flat=\{i !== steps\.length - 1\} size="flush" class="pb-step"/);
  });
  it('la fila seleccionada se eleva con sombra', () => {
    const r = rule(read('styles/upcoming.css'), '.pb-rowcard:has(.pb-row.sel)');
    expect(r).toMatch(/--s: 8px/);
    expect(r).toMatch(/--sh: 8px/);
    expect(r).toMatch(/--pb-shape: var\(--pb-shape-up\)/);
  });
});

describe('espaciado · la imagen nunca toca el borde', () => {
  it('proyecto destacado: la tarjeta pone el padding grande y el contenido va inset', () => {
    const astro = read('components/events/Showcase.astro');
    expect(astro).toMatch(/<Card as="article" size="l" class="pb-feat"/);
    expect(astro).toMatch(/<Card as="article" size="m" class="pb-pcard"/);
    const css = read('styles/showcase.css');
    expect(rule(css, '.pb-feat,\n.pb-pgrid2.is-one .pb-pcard')).toMatch(/gap: 44px/);
    expect(rule(css, '.pb-featR,\n.pb-pgrid2.is-one .pb-pcardb')).not.toMatch(/padding: 33px/);
    expect(rule(css, '.pb-pcardb')).not.toMatch(/padding: 25px/);
  });
  it('la ventana de captura recorta a 4 px y lleva su borde', () => {
    const r = rule(read('styles/showcase.css'), '.pb-browser');
    expect(r).toMatch(/border: 2px solid var\(--pb-white\)/);
    expect(r).toMatch(/clip-path: var\(--pb-shape-flat\)/);
    expect(r).not.toMatch(/border-radius/);
  });
  it('miembro: el padding es de la tarjeta; foto y texto comparten el mismo inset', () => {
    expect(read('components/team/MemberCard.astro')).toMatch(/<Card as="article" size="m" class="pb-mem"/);
    const css = read('styles/team.css');
    expect(rule(css, '.pb-photo')).not.toMatch(/margin: 10px 10px 0/);
    expect(rule(css, '.pb-photo')).toMatch(/clip-path: var\(--pb-shape-flat\)/);
    expect(rule(css, '.pb-memb')).toMatch(/padding: 0/);
    expect(rule(css, '.pb-mem')).toMatch(/gap: var\(--pb-card-pad-m\)/);
  });
  it('el cargo sigue siendo oro y el enlace tiene 44 px de zona de toque', () => {
    const css = read('styles/team.css');
    expect(rule(css, '.pb-role')).toMatch(/color: var\(--pb-accent\)/);
    expect(rule(css, '.pb-slink')).toMatch(/min-height: 44px/);
  });
  it('proyecto: los datos de equipo y autoría ya no parecen botones', () => {
    const astro = read('components/events/Showcase.astro');
    expect(astro).toMatch(/<dl class="pb-feat__meta">/);
    expect(astro).not.toMatch(/<span class="pb-tag">\{hero\.team\}/);
  });
  it('los chips de tecnologías van con relleno tenue y sin borde', () => {
    expect(rule(read('styles/showcase.css'), '.pb-tech')).toMatch(/background: rgba\(242, 244, 250, 0\.08\)/);
    expect(rule(read('styles/showcase.css'), '.pb-tech')).not.toMatch(/border:/);
  });
});

describe('Unirme · el botón que lleva al formulario externo', () => {
  it('el formulario no se llena en la página: un botón abre Microsoft Forms', () => {
    const a = read('components/join/JoinForm.astro');
    expect(a).toMatch(/external/);
    expect(a).not.toMatch(/<input|<form|<select|<textarea/);
  });
  it('el botón lleva el sello E: esquinas de 4 px y sombra sólida', () => {
    expect(read('components/join/JoinForm.astro')).toMatch(/class="lg pix"/);
    const css = read('styles/buttons.css');
    const r = rule(css, '.pb-b1.pix');
    expect(r).toMatch(/--s: 4px/);
    expect(r).toMatch(/--sh: 4px/);
    expect(r).toMatch(/clip-path: var\(--pb-shape-up\)/);
    expect(rule(css, '.pb-b1.pix::after')).toMatch(/background: var\(--pb-card-cast, var\(--pb-navy-950\)\)/);
  });
});

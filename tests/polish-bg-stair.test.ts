// Fondos sin manchas: escalera de píxeles (P4) y campo de puntos del titular reutilizable (P3 preparado).
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const SRC = new URL('../src/', import.meta.url);
const read = (p: string) => readFileSync(new URL(p, SRC), 'utf8');
const strip = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '');
const block = (css: string, sel: string) => new RegExp(`${sel.replace(/[.]/g, '\\.')} \\{([^}]*)\\}`).exec(css)?.[1] ?? '';

describe('escalera de píxeles (.pb-stair)', () => {
  const g = strip(read('styles/global.css'));
  const rule = block(g, '.pb-stair');
  it('plana: recorte escalonado de 8 peldaños, sin degradado radial ni animación', () => {
    expect(rule).toMatch(/clip-path: polygon\(/);
    expect(rule.match(/calc\(100% - \d \* var\(--st\)\)/g)!.length).toBeGreaterThanOrEqual(16);
    expect(rule).not.toMatch(/radial|animation|transition|filter/);
  });
  it('el pie se desvanece: sin corte seco contra la sección siguiente', () => {
    expect(rule).toMatch(/mask-image: linear-gradient\(to top, transparent/);
  });
  it('la usan Próximos eventos, la directiva y el detalle del evento', () => {
    for (const f of ['components/home/UpcomingEvents.astro', 'components/team/Board.astro', 'components/event/DetailAbout.astro'])
      expect(read(f), f).toMatch(/class="pb-stair"/);
  });
  it('ya no quedan manchas de luz en los fondos de sección', () => {
    for (const f of ['styles/upcoming.css', 'styles/team.css', 'styles/event-detail.css'])
      expect(strip(read(f)), f).not.toMatch(/radial-gradient/);
  });
});

describe('campo de puntos (.pb-dotfield)', () => {
  const g = strip(read('styles/global.css'));
  it('puntos finos con máscara lineal; variantes --right (P3) y --left; en tinta sobre papel', () => {
    expect(block(g, '.pb-dotfield')).toMatch(/mask-image: linear-gradient/);
    expect(block(g, '.pb-dotfield')).not.toMatch(/mask-image:[^;]*radial/);
    expect(g).toMatch(/\.pb-dotfield--right \{[^}]*linear-gradient/);
    expect(g).toMatch(/\.pb-dotfield--left \{[^}]*linear-gradient/);
    expect(g).toMatch(/\.pb-on-light \.pb-dotfield \{[^}]*19, 32, 90/);
  });
  it('continuo: se desvanece en los extremos verticales con px, nunca corta al borde de la sección', () => {
    const r = block(g, '.pb-dotfield');
    expect(r).toMatch(/mask-image: linear-gradient\(to bottom, transparent, #000 \d+px, #000 calc\(100% - \d+px\), transparent\), var\(--pb-dotfield-x\)/);
    expect(r).toMatch(/mask-composite: intersect/);
  });
  it('se usa en claro (calendario) y en oscuro (directiva, detalle, vitrina)', () => {
    for (const f of ['components/events/Calendar.astro', 'components/team/Board.astro', 'components/event/DetailAbout.astro', 'components/events/Showcase.astro'])
      expect(read(f), f).toMatch(/pb-dotfield/);
  });
  it('los fondos que lo alojan recortan (overflow: clip) y no reciben eventos', () => {
    for (const [f, sel] of [
      ['styles/calendar.css', '.pb-calendar__bg'],
      ['styles/showcase.css', '.pb-showcase__bg'],
      ['styles/team.css', '.pb-board-bg'],
      ['styles/event-detail.css', '.pb-dabout__bg,\n.pb-dsched__bg'],
    ] as const) {
      const css = strip(read(f));
      const i = css.indexOf(sel);
      expect(i, `${f} ${sel}`).toBeGreaterThan(-1);
      const body = css.slice(css.indexOf('{', i), css.indexOf('}', i));
      expect(body, f).toMatch(/overflow: clip/);
      expect(body, f).toMatch(/pointer-events: none/);
    }
  });
});

describe('calendario: "Por confirmar" una sola vez', () => {
  it('sin fecha no hay mes ni lugar repetidos; la pastilla lleva el estado', () => {
    const f = read('lib/filter.ts');
    expect(f).not.toMatch(/'Por confirmar'/);
    const a = read('components/events/Calendar.astro');
    expect(a).toMatch(/\{r\.month && /);
    expect(a).toMatch(/<Status status=\{r\.status\} \/>/);
  });
});

it('no hay archivos de estilo con manchas radiales grandes de fondo de sección', () => {
  const walk = (d: string): string[] => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
  const bad = walk(new URL('styles/', SRC).pathname.replace(/^\/([A-Za-z]:)/, '$1'))
    .filter((f) => /(upcoming|team|event-detail)\.css$/.test(f))
    .filter((f) => /radial-gradient/.test(strip(readFileSync(f, 'utf8'))));
  expect(bad).toEqual([]);
});

// WOR-200 · Marcos de líneas y cruces en las listas y la vitrina; cruces en marcos, cuadrados en tarjetas.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

describe('WOR-200 · marcos', () => {
  it('FrameCrosses pone cuatro cruces: las de arriba a −1 px (sobre la línea del borde superior)', () => {
    const c = read('components/FrameCrosses.astro');
    expect(c.match(/<Cross /g)).toHaveLength(4);
    expect(c).toMatch(/y="-1px"/);
    expect(c).toMatch(/y="100%"/);
  });

  it('lo usan la lista de Inicio, el calendario, la vitrina y sus filas', () => {
    expect(read('components/home/UpcomingEvents.astro')).toMatch(/<FrameCrosses/);
    expect(read('components/events/Calendar.astro')).toMatch(/<FrameCrosses/);
    const s = read('components/events/Showcase.astro');
    expect(s.match(/<FrameCrosses/g)).toHaveLength(2);
    expect(s).toMatch(/class="pb-vframe"/);
  });

  it('cada marco tiene borde superior e inferior de 1 px', () => {
    expect(read('styles/upcoming.css')).toMatch(/\.pb-rows \{[^}]*border-bottom: 1px/);
    expect(read('styles/calendar.css')).toMatch(/\.pb-calendar__list \{[^}]*border-bottom: 1px/);
    expect(read('styles/showcase.css')).toMatch(/\.pb-plist \{[^}]*border-bottom: 1px/);
    expect(read('styles/showcase.css')).toMatch(/\.pb-vframe \{[^}]*border-block: 1px/);
  });
});

describe('WOR-200 · cruces a ras de la línea', () => {
  it('las cruces de la derecha caen dentro del marco (la raya mide 1 px)', () => {
    expect(read('components/FrameCrosses.astro').match(/x="calc\(100% - 1px\)"/g)).toHaveLength(2);
  });
});

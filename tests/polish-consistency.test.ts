// WOR-200 ronda 3 · Consistencia: procesador solo en Directiva y docente dentro de Card.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

describe('ronda 3 · iconos de sección', () => {
  it('SectionChip dibuja consola por defecto y procesador con icon="cpu"', () => {
    const c = read('components/SectionChip.astro');
    expect(c).toMatch(/icon\??: 'terminal' \| 'cpu'/);
    expect(c).toMatch(/icon === 'cpu'/);
  });
  it('solo la Directiva usa el procesador', () => {
    expect(read('components/team/Board.astro')).toMatch(/<SectionChip icon="cpu"/);
    expect(read('components/home/UpcomingEvents.astro')).not.toMatch(/icon="cpu"/);
    expect(read('components/events/Showcase.astro')).not.toMatch(/icon="cpu"/);
  });
});

describe('ronda 3 · docente', () => {
  it('el docente va en una tarjeta con contorno punteado y la foto con radio interior', () => {
    expect(read('components/team/Tutor.astro')).toMatch(/<Card[^>]*\bdots\b[^>]*class="pb-tutor"/);
    expect(read('styles/tutor.css')).toMatch(/\.pb-tutor-photo \{[^}]*border-radius: var\(--pb-r-inner\)/);
  });
});

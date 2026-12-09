// WOR-200 · Matriz de puntos estática (solo CSS) en tres zonas oscuras con aire.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

describe('WOR-200 · puntos', () => {
  it('es un degradado sin imágenes ni animación', () => {
    const rule = /\.pb-dots \{([^}]*)\}/.exec(read('styles/global.css'))![1]!;
    expect(rule).toMatch(/radial-gradient/);
    expect(rule).not.toMatch(/url\(|animation/);
  });

  it('está en Próximos eventos, la vitrina y Unirme', () => {
    for (const f of ['components/home/UpcomingEvents.astro', 'components/events/Showcase.astro', 'components/join/JoinForm.astro'])
      expect(read(f), f).toMatch(/class="pb-dots" aria-hidden="true"/);
  });
});

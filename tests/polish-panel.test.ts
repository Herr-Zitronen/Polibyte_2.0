// WOR-200 · El Panel con efectos (dibujo, pulso, luz del cursor, cruces animadas) se reemplaza por Card con contorno punteado.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const SRC = join(import.meta.dirname, '../src');
const read = (p: string) => readFileSync(join(SRC, p), 'utf8');
const walk = (d: string): string[] =>
  readdirSync(join(SRC, d), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));

describe('WOR-200 · Panel reemplazado', () => {
  it('Panel.astro y nearest-edge ya no existen', () => {
    expect(existsSync(join(SRC, 'components/Panel.astro'))).toBe(false);
    expect(existsSync(join(SRC, 'lib/nearest-edge.ts'))).toBe(false);
  });

  it('nada importa Panel ni usa sus clases de efectos', () => {
    const all = walk('.').filter((f) => /\.(astro|ts|css)$/.test(f) && !f.endsWith('.test.ts'));
    for (const f of all) {
      const t = read(f);
      expect(t, f).not.toMatch(/Panel\.astro|\bpb-(draw|pulse|edge|glow|fxl|fxc|arm|hp)\b|nearestEdge/);
    }
  });

  it('los seis sitios usan Card con contorno punteado', () => {
    for (const f of ['event/DetailAbout', 'event/DetailRegistration', 'home/JoinCta', 'home/NextEvent', 'join/JoinForm', 'team/MemberCard'])
      expect(read(`components/${f}.astro`), f).toMatch(/<Card[^>]*\bdots\b/);
  });

  it('el observador de entrada se queda (indicador y cuenta regresiva) pero sin cursor ni dibujo', () => {
    const fx = read('scripts/fx.ts');
    expect(fx).toMatch(/\[data-fx\]/);
    expect(fx).not.toMatch(/--gx|nearest|pb-arm|pb-draw/);
  });

  it('la cruz es estática: sin destello', () => {
    expect(read('styles/fx.css')).not.toMatch(/\.pb-x > i|pb-pulse|@keyframes pb-e[tr]/);
  });
});

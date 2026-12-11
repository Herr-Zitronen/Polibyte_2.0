// WOR-200 · El indicador no late: se arma una vez al entrar su panel y queda quieto.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

describe('WOR-200 · indicador', () => {
  it('solo el comecocos hace bucle (sus tres cuadros); nada parpadea ni pulsa', () => {
    expect(read('styles/tags.css')).not.toMatch(/pb-pulse|pb-blink/);
    expect(read('styles/tags.css').match(/infinite/g)).toHaveLength(3);
    expect(read('styles/tags.css').match(/animation: pb-chomp-[omc] /g)).toHaveLength(3);
    expect(read('styles/next-event.css')).not.toMatch(/\.pb-cell\.now[^{}]*\{[^}]*pb-blink/);
  });

  it('mastica en bucle y la pastilla de estado va sin punto por defecto', () => {
    expect(read('styles/tags.css')).toMatch(/@keyframes pb-chomp-o/);
    expect(read('components/Status.astro')).toMatch(/dot = false/);
    expect(read('components/home/UpcomingEvents.astro')).not.toMatch(/dot=/);
  });
});

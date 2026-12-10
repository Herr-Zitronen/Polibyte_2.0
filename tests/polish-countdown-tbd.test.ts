// WOR-200 ronda 3 · Sin evento con fecha, Inicio muestra el panel con la cuenta en guiones (nunca desaparece).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

describe('panel del próximo evento sin fecha', () => {
  const n = read('components/home/NextEvent.astro');
  it('renderiza un Card con nodos y cuenta en guiones cuando no hay evento', () => {
    expect(n).toMatch(/!event && \(/);
    expect(n).toMatch(/id="proximo"[^>]*class="pb-panel pb-panel--tbd"/);
    expect(n).toMatch(/-- : -- : --/);
    expect(n).toMatch(/Fecha por confirmar/);
  });
  it('lleva a Unirme, no a una inscripción inexistente', () => {
    expect(n).toMatch(/href="\/unirme\/"/);
  });
  it('los guiones no se anuncian como temporizador', () => {
    expect(n).toMatch(/class="pb-tbd-count" aria-hidden="true"/);
  });
});

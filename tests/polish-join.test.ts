// WOR-200 · Unirme: un solo botón de formulario y "Volver al inicio" centrado.
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

it('los pasos no repiten el botón del formulario y centran la vuelta al inicio', () => {
  expect(read('components/join/JoinSteps.astro')).not.toMatch(/Llenar formulario de ingreso|formUrl/);
  expect(read('styles/join.css')).toMatch(/\.pb-join-steps__actions\s*\{[^}]*justify-content:\s*center/);
});

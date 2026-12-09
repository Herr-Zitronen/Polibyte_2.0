// WOR-200 · Pulido según el HIG: lectura cómoda y respuesta a "aumentar contraste".
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/styles/${p}`, import.meta.url), 'utf8');

describe('WOR-200 · HIG', () => {
  it('títulos equilibrados y párrafos sin viudas (sin tocar el titular animado)', () => {
    const g = read('global.css');
    expect(g).toMatch(/:is\(h1, h2, h3\):not\(\.pb-h1\)\s*\{[^}]*text-wrap:\s*balance/);
    expect(g).toMatch(/p:not\(\.pb-h1\)\s*\{[^}]*text-wrap:\s*pretty/);
  });

  it('con más contraste, líneas y texto secundario se refuerzan', () => {
    expect(read('tokens.css')).toMatch(/@media \(prefers-contrast: more\)[\s\S]*--pb-line-sep[\s\S]*--pb-muted-dark/);
  });

  it('la pastilla de estado usa 13 px', () => {
    expect(read('tags.css')).toMatch(/\.pb-st \{[^}]*font-size:\s*13px/);
  });
});

// "Por confirmar" a 13 px mide ~156 px: una columna de 136 px la cortaba (.pb-row usa overflow: clip).
it('la columna de estado de las filas de Inicio admite "Por confirmar"', () => {
  const css = read('upcoming.css');
  expect(css).not.toMatch(/grid-template-columns:[^;]*136px/);
  expect(css).toMatch(/grid-template-columns: 44px minmax\(0, 1fr\) 128px 160px;/);
});

it('solo el primer evento lleva la pastilla rellena', () => {
  expect(read('upcoming.css')).toMatch(/.pb-rowcard ~ .pb-rowcard .pb-st--upcoming \{[^}]*background: transparent/);
});

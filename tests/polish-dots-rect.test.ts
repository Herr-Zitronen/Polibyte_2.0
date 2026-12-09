// WOR-200 · Los puntos de sección también nacen de una esquina con desvanecido rectangular, sin máscara circular.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
const block = css.slice(css.indexOf('.pb-dots {'), css.indexOf('}', css.indexOf('.pb-dots {')) + 1);

describe('WOR-200 · .pb-dots', () => {
  it('máscara rectangular desde la esquina superior derecha', () => {
    expect(block).not.toMatch(/radial-gradient\([^)]*at 100%/);
    expect(block).toMatch(/mask-composite: intersect/);
    expect(block).toMatch(/to left/);
  });
});

import { describe, expect, it } from 'vitest';
import { REVEAL, revealDelays, revealVariant } from './reveal';

describe('revealDelays', () => {
  it('escalona los que entran juntos, 75 ms entre cada uno', () => {
    expect(revealDelays(4)).toEqual([0, 75, 150, 225]);
  });

  it('tiene tope: un lote largo no espera más de maxSteps pasos', () => {
    const d = revealDelays(12);
    expect(Math.max(...d)).toBe(REVEAL.stepMs * REVEAL.maxSteps);
    expect(d).toHaveLength(12);
  });

  it('el paso queda en el rango pedido (60-90 ms)', () => {
    expect(REVEAL.stepMs).toBeGreaterThanOrEqual(60);
    expect(REVEAL.stepMs).toBeLessThanOrEqual(90);
  });

  it('sin elementos, sin retrasos', () => {
    expect(revealDelays(0)).toEqual([]);
  });
});

describe('revealVariant', () => {
  it('por defecto sube; "fade" solo se funde', () => {
    expect(revealVariant('')).toBe('up');
    expect(revealVariant(null)).toBe('up');
    expect(revealVariant('fade')).toBe('fade');
    expect(revealVariant('otra')).toBe('up');
  });
});

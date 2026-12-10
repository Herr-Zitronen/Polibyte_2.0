// Apariciones al entrar en pantalla (fx.ts · initReveal). Lógica pura: el retraso de cada elemento de un lote
// (los que el IntersectionObserver entrega juntos) y la variante pedida en `data-reveal`.

export const REVEAL = {
  /** Entre un elemento y el siguiente del mismo lote. */
  stepMs: 75,
  /** Tope: en un lote largo, del séptimo en adelante salen juntos. */
  maxSteps: 6,
} as const;

/** Retrasos en ms para `count` elementos que entran a la vez, en orden de documento. */
export function revealDelays(count: number, stepMs: number = REVEAL.stepMs, maxSteps: number = REVEAL.maxSteps): number[] {
  return Array.from({ length: count }, (_, i) => Math.min(i, maxSteps) * stepMs);
}

export type RevealVariant = 'up' | 'fade';

/** `data-reveal` vacío (o cualquier otro valor) sube; `data-reveal="fade"` solo se funde. */
export function revealVariant(attr: string | null): RevealVariant {
  return attr === 'fade' ? 'fade' : 'up';
}

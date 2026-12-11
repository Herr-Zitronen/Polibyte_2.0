// El indicador de píxel es un comecocos cuyo gesto cuenta el estado del evento.
import { describe, expect, it } from 'vitest';
import { pacState, pacStateForTiming } from './pac-state';

describe('pacState (estado del evento → gesto)', () => {
  it('próximo mastica', () => expect(pacState('upcoming')).toBe('chomp'));
  it('por confirmar espera con la boca abierta, quieto', () => expect(pacState('tbd')).toBe('open'));
  it('realizado queda con la boca cerrada, quieto', () => expect(pacState('past')).toBe('closed'));
});

describe('pacStateForTiming (portada del detalle)', () => {
  it('cuenta regresiva mastica', () => expect(pacStateForTiming('countdown')).toBe('chomp'));
  it('sin fecha espera', () => expect(pacStateForTiming('tbd')).toBe('open'));
  it('realizado se cierra', () => expect(pacStateForTiming('done')).toBe('closed'));
});

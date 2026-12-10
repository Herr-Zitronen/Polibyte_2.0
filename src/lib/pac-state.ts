// El indicador de píxel es un comecocos: su gesto cuenta el estado del evento (DESIGN §3.2).
import type { EventStatus } from './status-labels';

/** chomp: mastica (activo) · open: boca abierta, quieto (esperando) · closed: boca cerrada, quieto (terminado). */
export type PacState = 'chomp' | 'open' | 'closed';

const BY_STATUS: Record<EventStatus, PacState> = { upcoming: 'chomp', tbd: 'open', past: 'closed' };
const BY_TIMING: Record<'countdown' | 'tbd' | 'done', PacState> = { countdown: 'chomp', tbd: 'open', done: 'closed' };

export const pacState = (status: EventStatus): PacState => BY_STATUS[status];
export const pacStateForTiming = (kind: 'countdown' | 'tbd' | 'done'): PacState => BY_TIMING[kind];

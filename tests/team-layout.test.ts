// /equipo/ con la directiva 2026–2027 (6 cargos) y la tutora (Joel, 2026-12-10).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');
const team = read('styles/team.css');
const tutor = read('styles/tutor.css');

describe('directiva: la fila incompleta se centra sola, cualquiera sea el número de miembros', () => {
  it('sin desplazamientos fijos por posición (con 6 eran dos filas completas desalineadas)', () => {
    expect(team).not.toMatch(/\.pb-mem:nth-of-type\(4\)\s*\{/);
    expect(team).not.toMatch(/\.pb-mem:nth-of-type\(5\)\s*\{/);
  });

  it('3 por fila: si sobran 2, la penúltima arranca en la columna 2; si sobra 1, va al centro', () => {
    expect(team).toMatch(/\.pb-mem:nth-of-type\(3n \+ 1\):nth-last-of-type\(2\) \{\s*grid-column: 2 \/ span 2;/);
    expect(team).toMatch(/\.pb-mem:nth-of-type\(3n \+ 1\):last-of-type \{\s*grid-column: 3 \/ span 2;/);
  });

  it('2 por fila (≤ 960 px): si sobra 1, va al centro', () => {
    const narrow = team.slice(team.indexOf('@media (max-width: 960px)'));
    expect(narrow).toMatch(/\.pb-mem:nth-of-type\(odd\):last-of-type \{\s*grid-column: 2 \/ span 2;/);
  });
});

describe('tutora: foto cuadrada y arriba', () => {
  it('la foto es cuadrada como las de la directiva', () => {
    expect(tutor).toMatch(/\.pb-tutor-photo \{[^}]*aspect-ratio: 1 \/ 1;/);
  });

  it('foto y texto se alinean arriba (antes, abajo: la foto quedaba más baja que el nombre)', () => {
    expect(tutor).toMatch(/\.pb-tutor \{[^}]*align-items: start;/);
  });

  it('el nombre va corto, con sus títulos', () => {
    expect(read('content/members/tutor.md')).toMatch(/^name: 'Ing\. Gisel Bastidas, Mgs\.'$/m);
  });
});

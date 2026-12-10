// Pulido · el cuadro de píxel del indicador pasa a ser un comecocos de 7×7, con un gesto por estado del evento.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const SRC = new URL('../src/', import.meta.url);
const read = (p: string) => readFileSync(new URL(p, SRC), 'utf8');
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const f = join(dir, n);
    return statSync(f).isDirectory() ? walk(f) : [f];
  });

const tags = read('styles/tags.css');
const dotBlock = (() => {
  const i = tags.indexOf('.pb-dot {');
  return tags.slice(i, tags.indexOf('.pb-st {'));
})();

describe('componente Pac', () => {
  it('es un .pb-dot decorativo con tres cuadros y un gesto por data-pac', () => {
    const pac = read('components/Pac.astro');
    expect(pac).toMatch(/class:list=\{\['pb-dot'/);
    expect(pac).toMatch(/aria-hidden="true"/);
    expect(pac).toMatch(/data-pac=\{state\}/);
    for (const f of ['o', 'm', 'c']) expect(pac).toMatch(new RegExp(`<i class="${f}"`));
  });
  it('por defecto queda quieto con la boca abierta', () => {
    expect(read('components/Pac.astro')).toMatch(/state = 'open'/);
  });
  it('nadie dibuja el indicador a mano: solo Pac.astro usa class="pb-dot"', () => {
    const offenders = walk(fileURLToPath(SRC))
      .filter((f) => /\.astro$/.test(f) && !f.endsWith('Pac.astro'))
      .filter((f) => /class="pb-dot"/.test(readFileSync(f, 'utf8')));
    expect(offenders).toEqual([]);
  });
});

describe('sprite y movimiento (tags.css)', () => {
  it('tres cuadros 7×7 como máscara, a 14 px (celda de 2 px)', () => {
    expect(dotBlock).toMatch(/width: 14px/);
    expect(dotBlock).toMatch(/height: 14px/);
    for (const f of ['open', 'mid', 'closed']) {
      const m = new RegExp(`--pb-pac-${f}: url\\("data:image/svg\\+xml,([^"]*)"\\)`).exec(dotBlock);
      expect(m, f).toBeTruthy();
      const svg = decodeURIComponent(m![1]!);
      expect(svg).toMatch(/viewBox='0 0 7 7'/);
      expect(svg).toMatch(/shape-rendering='crispEdges'/);
    }
    expect(dotBlock).toMatch(/mask:/);
  });
  it('solo mastica con data-pac="chomp"; los demás gestos no se mueven', () => {
    expect(tags).toMatch(/\.pb-dot\[data-pac='chomp'\] > \.c \{[^}]*animation: pb-chomp-c/);
    expect(tags).not.toMatch(/\.pb-dot\[data-pac='(open|closed)'\][^{]*\{[^}]*animation/);
  });
  it('el bucle solo toca opacity, en pasos; el cuadro abierto queda por defecto', () => {
    const kf = [...tags.matchAll(/@keyframes pb-chomp-[omc] \{([\s\S]*?)\n\}/g)].map((m) => m[1]!);
    expect(kf).toHaveLength(3);
    for (const k of kf) {
      expect(k).toMatch(/opacity/);
      expect(k).not.toMatch(/transform|filter|mask|background|width|height/);
    }
    expect(tags).toMatch(/\.pb-dot > \.o \{[^}]*opacity: 1/);
    expect(tags).toMatch(/steps\(1, end\) infinite/);
  });
  it('el viejo indicador de dos mitades desaparece', () => {
    expect(tags).not.toMatch(/pb-armA|pb-armB/);
  });
  it('gestos quietos: cerrado atenuado, abierto sin atenuar', () => {
    expect(tags).toMatch(/\.pb-dot\[data-pac='closed'\] \{[^}]*opacity: 0?\.55/);
    expect(tags).toMatch(/\.pb-dot\[data-pac='closed'\] > \.c \{[^}]*opacity: 1/);
  });
  it('se pausa fuera de pantalla y queda quieto con movimiento reducido', () => {
    expect(tags).toMatch(/\[data-fx\]\.is-off \.pb-dot > i/);
    expect(tags.slice(tags.lastIndexOf('prefers-reduced-motion'))).toMatch(/\.pb-dot\[data-pac='chomp'\] > i[^{]*\{[^}]*animation: none/);
  });
  it('con movimiento reducido el comecocos se ve abierto (los otros cuadros ocultos)', () => {
    const rm = tags.slice(tags.lastIndexOf('prefers-reduced-motion'));
    expect(rm).toMatch(/\.pb-dot\[data-pac='chomp'\] > \.o \{[^}]*opacity: 1/);
    expect(rm).toMatch(/\.pb-dot\[data-pac='chomp'\] > \.m,[\s\S]*?\.pb-dot\[data-pac='chomp'\] > \.c \{[^}]*opacity: 0/);
  });
  it('la pastilla de estado deja sitio al comecocos', () => {
    const st = /\.pb-st \.pb-dot \{([^}]*)\}/.exec(tags)![1]!;
    expect(st).toMatch(/width: 14px/);
    expect(st).toMatch(/margin-top: -7px/);
  });
});

describe('cada superficie usa el gesto de su estado', () => {
  it('Status: el punto sigue el estado (próximo mastica, por confirmar espera, realizado se cierra)', () => {
    const s = read('components/Status.astro');
    expect(s).toMatch(/<Pac state=\{pacState\(status\)\}/);
  });
  it('Próximo evento: con fecha mastica; sin fecha espera', () => {
    const n = read('components/home/NextEvent.astro');
    expect([...n.matchAll(/<Pac [^>]*>/g)].map((m) => m[0])).toEqual([
      expect.stringMatching(/state="chomp"/),
      expect.stringMatching(/state="open"/),
    ]);
  });
  it('detalle del evento: el gesto sale del estado de la portada', () => {
    expect(read('components/event/DetailHero.astro')).toMatch(/<Pac state=\{pacStateForTiming\(timing\.kind\)\}/);
  });
  it('destacado: boca abierta y tres puntos; la barra: quieto; inscripciones abiertas: mastica', () => {
    expect(read('components/events/Showcase.astro')).toMatch(/<Pac state="open" trail \/>/);
    expect(read('components/HeaderChip.astro')).toMatch(/<Pac state="open" \/>/);
    expect(read('components/join/JoinForm.astro')).toMatch(/<Pac state="chomp" \/>/);
  });
  it('los puntos de la estela son cuadrados de 4 px, fuera del flujo del texto', () => {
    expect(tags).toMatch(/\.pb-dot--trail::after \{[^}]*repeating-linear-gradient/s);
    expect(tags).toMatch(/\.pb-dot--trail \{[^}]*margin-right: 2[0-9]px/s);
  });
});

describe('el oro sigue siendo escaso', () => {
  it('el color del comecocos sigue saliendo de --pb-dot-color (acento, tinta o blanco según la superficie)', () => {
    expect(dotBlock).toMatch(/--pb-dot-color: var\(--pb-accent\)/);
    expect(dotBlock).toMatch(/background: var\(--pb-dot-color\)/);
  });
});

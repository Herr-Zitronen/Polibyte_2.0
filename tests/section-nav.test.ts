// Menú de líneas lateral (SectionNav): solo barras, en el borde izquierdo, centrado. Se arma en el cliente con las
// secciones de la página que llevan data-nav (así sigue a las secciones condicionales sin listas a mano).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');
const css = read('styles/section-nav.css');

describe('SectionNav', () => {
  it('vive en Base, una vez, solo con la barra (no en /lab/)', () => {
    expect(read('layouts/Base.astro')).toMatch(/\{header && <SectionNav \/>\}/);
    expect(read('components/SectionNav.astro')).toMatch(/<nav class="pb-snav" aria-label="Secciones de la página" data-snav hidden>/);
  });

  it('cada sección con id de las páginas lleva su nombre en data-nav', () => {
    const labelled: Record<string, RegExp> = {
      'components/home/Hero.astro': /id="top"[^>]*data-nav="Portada"/,
      'components/home/WhatWeDo.astro': /id="que-hacemos"[^>]*data-nav="Qué hacemos"/,
      'components/home/UpcomingEvents.astro': /id="calendario"[^>]*data-nav="Próximos eventos"/,
      'components/home/JoinCta.astro': /id="unirme"[^>]*data-nav="Únete"/,
      'components/events/Recap.astro': /id="recap"[^>]*data-nav="Último evento"/,
      'components/events/Showcase.astro': /id=\{id\}[^>]*data-nav="Proyectos destacados"/,
      'components/events/Calendar.astro': /id="calendario"[^>]*data-nav="Calendario"/,
      'components/events/Archive.astro': /id="archivo"[^>]*data-nav="Archivo"/,
      'components/event/DetailHero.astro': /id="top"[^>]*data-nav="Portada"/,
      'components/event/DetailAbout.astro': /id="sobre"[^>]*data-nav="Sobre el evento"/,
      'components/event/DetailSchedule.astro': /id="cronograma"[^>]*data-nav="Cronograma"/,
      'components/event/DetailRegistration.astro': /id="inscripcion"[^>]*data-nav="Inscripción"/,
      'components/team/TeamHero.astro': /id="top"[^>]*data-nav="Portada"/,
      'components/team/Board.astro': /id="directiva"[^>]*data-nav="Directiva"/,
      'components/team/Tutor.astro': /id="tutor"[^>]*data-nav="Tutor"/,
      'components/join/JoinForm.astro': /id="top"[^>]*data-nav="Formulario"/,
      'components/join/JoinSteps.astro': /id="pasos"[^>]*data-nav="Cómo es el ingreso"/,
    };
    for (const [file, re] of Object.entries(labelled)) expect(read(file), file).toMatch(re);
  });

  it('solo se anima transform y opacity: la línea activa no cambia de ancho, se escala', () => {
    expect(css).not.toMatch(/transition:[^;]*width/);
    expect(css).toMatch(/\.pb-snav__line \{[^}]*width: 28px;[^}]*transform: scaleX\(0\.5714\);[^}]*transform-origin: left;[^}]*opacity: 0\.3;/);
    expect(css).toMatch(/transition: transform 300ms ease-out, opacity 300ms ease-out;/);
    expect(css).toMatch(/\[aria-current='true'\] \.pb-snav__line \{[^}]*transform: none;[^}]*opacity: 1;/);
  });

  it('oro sobre secciones oscuras, tinta sobre claras (único acento, DESIGN §2.1)', () => {
    expect(css).toMatch(/\[aria-current='true'\] \.pb-snav__line \{[^}]*background: var\(--pb-accent\);/);
    expect(css).toMatch(/\.pb-snav\[data-theme='light'\] \[aria-current='true'\] \.pb-snav__line \{[^}]*background: var\(--pb-ink\);/);
  });

  it('solo con espacio libre a la izquierda del contenido (≥1400 px): nunca encima del texto', () => {
    expect(css).toMatch(/@media \(min-width: 1400px\) \{\s*\.pb-snav:not\(\[hidden\]\) \{[^}]*position: fixed;[^}]*left: calc\(24px \+ env\(safe-area-inset-left\)\);[^}]*top: 50%;/);
    expect(css).toMatch(/\.pb-snav \{\s*display: none;/);
  });

  it('cada enlace mide al menos 24 px de alto (WCAG 2.2, target-size), aunque la línea mida 2', () => {
    expect(css).toMatch(/\.pb-snav a \{[^}]*padding: 11px 0;/);
  });

  it('entre el grano (10) y la barra (20)', () => {
    const z = Number(css.match(/z-index: (\d+);/)?.[1]);
    expect(z).toBeGreaterThan(11);
    expect(z).toBeLessThan(20);
  });

  it('detecta la sección activa con IntersectionObserver en la franja central, sin listener de scroll', () => {
    const js = read('scripts/section-nav.ts');
    expect(js).toMatch(/rootMargin: '-45% 0px -45% 0px'/);
    expect(js).not.toMatch(/addEventListener\(\s*'scroll'/);
  });

  it('movimiento reducido: cambio instantáneo, al final del archivo', () => {
    const tail = css.slice(css.lastIndexOf('@media (prefers-reduced-motion: reduce)'));
    expect(tail).toMatch(/\.pb-snav__line \{\s*transition: none;/);
  });
});

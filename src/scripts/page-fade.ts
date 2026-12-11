// Oscurecido entre páginas en táctil (transitions.css, DESIGN §4.1): la página vieja baja al azul marino con una
// capa del documento (no fija) y luego se navega. La nueva llega tapada (script del <head> de Base.astro) y sube.
// Con cursor no hace nada: ahí está la transición de vista nativa.
import { fadeTarget } from '../lib/page-fade';

/** 400 ms de bajada + 100 ms en azul, como la transición de vista de escritorio. */
const FADE_OUT_MS = 500;

export function initPageFade(): void {
  if (!matchMedia('(hover: none), (pointer: coarse)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // Navegador automatizado (Playwright 390 emula táctil): las E2E navegan sin esperar.
  if (navigator.webdriver) return;
  const root = document.documentElement;
  let leaving = false;

  document.addEventListener('click', (e) => {
    if (leaving || !(e.target instanceof Element)) return;
    const a = e.target.closest<HTMLAnchorElement>('a[href]');
    if (!a) return;
    const url = fadeTarget(e, { href: a.href, target: a.target, download: a.hasAttribute('download') }, new URL(location.href));
    if (!url) return;
    e.preventDefault();
    leaving = true;
    // La capa cubre desde una pantalla por encima de la vista hasta el final del documento (transitions.css).
    root.style.setProperty('--pb-fade-top', `${scrollY}px`);
    root.classList.add('pb-fade-out');
    try {
      sessionStorage.setItem('pb-fade', String(Date.now()));
    } catch {
      /* sin almacenamiento: la nueva aparece sin subir */
    }
    setTimeout(() => location.assign(url), FADE_OUT_MS);
  });

  // Al volver atrás, iOS restaura la página tal cual (bfcache): sin esto quedaría tapada.
  addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    leaving = false;
    root.classList.remove('pb-fade-out');
    root.style.removeProperty('--pb-fade-top');
  });
}

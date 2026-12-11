// Menú de líneas lateral (DESIGN §3.9). Se arma con las secciones de la página que llevan data-nav, una vez por
// documento (el sitio no usa ClientRouter: cada navegación carga una página nueva).
// - Sección activa: un IntersectionObserver con la franja central de la ventana (-45 % arriba y abajo), sin
//   listener de scroll.
// - Los enlaces son anclas normales: Lenis (anchors: true) las suaviza en escritorio y no disparan la transición
//   entre páginas (son de la misma página).
import { collectSections, isLightSection } from '../lib/section-nav';

export function initSectionNav(nav: HTMLElement): void {
  const sections = [...document.querySelectorAll<HTMLElement>('section[id][data-nav]')];
  const links = collectSections(sections.map((s) => ({ id: s.id, label: s.dataset['nav'] })));
  if (!links.length) return;

  const anchors = links.map(({ href, label }) => {
    const a = document.createElement('a');
    a.href = href;
    a.setAttribute('aria-label', label);
    const line = document.createElement('span');
    line.className = 'pb-snav__line';
    line.setAttribute('aria-hidden', 'true');
    a.append(line);
    return a;
  });
  nav.append(...anchors);
  nav.hidden = false;

  const byId = new Map(sections.map((s) => [s.id, s]));
  const setActive = (id: string) => {
    for (const a of anchors) {
      if (a.hash === `#${id}`) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
    const s = byId.get(id);
    nav.dataset['theme'] = s && isLightSection({ theme: s.dataset['theme'], className: s.className }) ? 'light' : 'dark';
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
    },
    { rootMargin: '-45% 0px -45% 0px' },
  );
  for (const { href } of links) {
    const s = byId.get(href.slice(1));
    if (s) io.observe(s);
  }
  setActive(links[0]!.href.slice(1));
}

// Efectos de página: UN IntersectionObserver y UN listener de cursor para todos (DESIGN §3.5).
import { lineOffset, reedOffset, type Pointer } from '../lib/line-parallax';
import { revealDelays } from '../lib/reveal';

let started = false;

// Un solo `pointermove` en todo el documento; los efectos se suscriben y trabajan en un rAF.
type PointerSub = (x: number, y: number, target: EventTarget | null) => void;
const subs: PointerSub[] = [];
let listening = false;

export function onPointer(sub: PointerSub): void {
  subs.push(sub);
  if (listening) return;
  listening = true;
  document.addEventListener(
    'pointermove',
    (e) => {
      for (const s of subs) s(e.clientX, e.clientY, e.target);
    },
    { passive: true },
  );
}

/** F5/F12: el hero y las líneas vivas pausan lo infinito fuera de pantalla. El hero no se oculta ni suelta
 *  sus animaciones de scroll (perf/fluidez-real). Medio viewport de margen: el cambio ocurre lejos de donde
 *  se mira y los barridos ya corren antes de asomar. */
function initOffscreen(): void {
  const toggle: IntersectionObserverCallback = (entries) => {
    for (const e of entries) e.target.classList.toggle('is-off', !e.isIntersecting);
  };
  const hero = document.querySelector<HTMLElement>('.pb-hero');
  if (hero) new IntersectionObserver(toggle, { rootMargin: '50% 0px' }).observe(hero);
  const live = document.querySelectorAll<HTMLElement>('.pb-hl, .pb-vl');
  if (live.length) {
    const liveIo = new IntersectionObserver(toggle);
    live.forEach((el) => liveIo.observe(el));
  }
}

/** F7 (WOR-93) + vidrio: el marco de líneas del hero (.pb-mouse) y el vidrio acanalado (.pb-reed) siguen al
 *  cursor. Solo con cursor y sin movimiento reducido; solo se escriben los que están en pantalla, una vez por
 *  cuadro, y solo `transform` (la transición CSS hace el resto). */
const depthOf = (el: HTMLElement): number => Number(el.dataset['depth'] ?? 1) || 1;

function lineTransform(el: HTMLElement, p: Pointer | null, view: { w: number; h: number }): string {
  const o = lineOffset(p, view, depthOf(el));
  return `translate3d(${o.x}px, ${o.y}px, 0)`;
}

function initFollow(): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover: hover)').matches) return;
  const els = [...document.querySelectorAll<HTMLElement>('.pb-mouse, .pb-reed')];
  if (!els.length) return;
  const visible = new Set<HTMLElement>();
  let pointer: Pointer | null = null;
  let raf = 0;
  const apply = () => {
    raf = 0;
    const view = { w: window.innerWidth, h: window.innerHeight };
    const reed = reedOffset(pointer, view);
    // Sin cursor, reposo = sin transform en línea (ni capa extra); la transición CSS lo devuelve a su sitio.
    for (const el of visible)
      el.style.transform = !pointer
        ? ''
        : el.classList.contains('pb-mouse')
          ? lineTransform(el, pointer, view)
          : `translate3d(${reed}px, 0, 0)`;
  };
  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(apply);
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const el = e.target as HTMLElement;
      if (e.isIntersecting) visible.add(el);
      else visible.delete(el);
    }
    schedule();
  });
  els.forEach((el) => io.observe(el));
  onPointer((x, y) => {
    pointer = { x, y };
    schedule();
  });
  // El cursor sale de la ventana: todo vuelve a reposo.
  document.documentElement.addEventListener('pointerleave', () => {
    pointer = null;
    schedule();
  });
}

/** Apariciones ([data-reveal]): un IntersectionObserver, una sola vez por elemento. Los que entran en el mismo
 *  lote se escalonan en orden de documento (revealDelays). No hay listeners de scroll: con Lenis el scroll sigue
 *  siendo el nativo de la ventana y el observador lo ve igual. Una página pre-renderizada espera a mostrarse. */
function initReveal(): void {
  const els = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
  if (!els.length) return;
  const show = (el: HTMLElement, delay: number) => {
    if (delay) el.style.setProperty('--pb-d', `${delay}ms`);
    el.classList.add('is-shown');
  };
  if (!('IntersectionObserver' in window)) {
    for (const el of els) show(el, 0);
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      const entering = entries
        .filter((e) => e.isIntersecting)
        .map((e) => e.target as HTMLElement)
        .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
      const delays = revealDelays(entering.length);
      entering.forEach((el, i) => {
        io.unobserve(el);
        show(el, delays[i] ?? 0);
      });
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  const observe = () => els.forEach((el) => io.observe(el));
  // `prerendering` aún no está en los tipos del DOM de TypeScript.
  if ((document as Document & { prerendering?: boolean }).prerendering) document.addEventListener('prerenderingchange', observe, { once: true });
  else observe();
}

/** Arranca una sola vez por página (Base.astro). Las tarjetas con nodos ([data-fx]) solo avisan cuándo
 *  están en pantalla: `is-off` fuera (pausa la cuenta regresiva) e `is-in` la primera vez que entran
 *  (arma el indicador de estado una vez). Sin cursor ni dibujo del borde. */
export function initFx(): void {
  if (started) return;
  started = true;
  initOffscreen();
  initFollow();
  initReveal();
  const cards = [...document.querySelectorAll<HTMLElement>('[data-fx]')];
  if (!cards.length) return;
  for (const el of cards) el.classList.add('is-off');
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const el = e.target as HTMLElement;
        el.classList.toggle('is-off', !e.isIntersecting);
        if (e.isIntersecting && e.intersectionRatio > 0.15 && !el.hasAttribute('data-drawn')) {
          el.classList.add('is-in');
          el.setAttribute('data-drawn', '');
        }
      }
    },
    { threshold: [0, 0.15] },
  );
  for (const el of cards) io.observe(el);
}

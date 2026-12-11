// Oscurecido entre páginas en táctil (transitions.css). Ahí no hay transición de vista: su capa fija dejaba
// sólida la píldora de Safari 26. Reglas puras; el DOM vive en scripts/page-fade.ts y en el <head> de Base.astro.

/** Edad máxima de la marca que deja el clic: la página nueva solo se tapa si llega justo después. */
export const FADE_FLAG_MAX_AGE_MS = 5000;

export interface ClickLike {
  button: number;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  defaultPrevented: boolean;
}

export interface LinkLike {
  href: string;
  target: string;
  download: boolean;
}

/** La URL a la que navegar con oscurecido, o null si el clic debe seguir su curso normal. */
export function fadeTarget(e: ClickLike, a: LinkLike, here: URL): URL | null {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  if ((a.target && a.target !== '_self') || a.download) return null;
  let url: URL;
  try {
    url = new URL(a.href, here);
  } catch {
    return null;
  }
  if (url.origin !== here.origin) return null;
  if (url.pathname.startsWith('/lab/')) return null;
  // Ancla en la misma página: es un salto, no un cambio de página.
  if (url.pathname === here.pathname && url.search === here.search) return null;
  return url;
}

/** ¿La marca (Date.now() del clic, en sessionStorage) es de hace un momento? */
export function isFreshFadeFlag(stored: string | null, now: number): boolean {
  const t = Number(stored);
  if (!stored || !Number.isFinite(t)) return false;
  const age = now - t;
  return age >= 0 && age < FADE_FLAG_MAX_AGE_MS;
}

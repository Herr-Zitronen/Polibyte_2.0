// Menú de líneas lateral (SectionNav): qué secciones entran y si una sección es clara. Lógica pura; el DOM vive
// en src/scripts/section-nav.ts.

/** Con menos secciones no hay nada que navegar: el menú no se muestra. */
export const MIN_SECTIONS = 2;

export type SectionSource = { id: string; label: string | null | undefined };
export type SectionLink = { href: string; label: string };

/** Secciones con id y nombre, en orden de documento y sin id repetidos. Vacío si no llegan a MIN_SECTIONS. */
export function collectSections(sources: readonly SectionSource[]): SectionLink[] {
  const seen = new Set<string>();
  const links: SectionLink[] = [];
  for (const { id, label } of sources) {
    const name = label?.trim();
    if (!id || !name || seen.has(id)) continue;
    seen.add(id);
    links.push({ href: `#${id}`, label: name });
  }
  return links.length >= MIN_SECTIONS ? links : [];
}

/** Clara si lleva data-theme="light" (como lee la barra) o la clase pb-on-light. */
export function isLightSection(section: { theme: string | undefined; className: string }): boolean {
  return section.theme === 'light' || section.className.split(/\s+/).includes('pb-on-light');
}

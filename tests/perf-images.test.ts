// Paso D · Imágenes de contenido (fotos del equipo y capturas de la vitrina) en AVIF con respaldo WebP.
// El envoltorio <picture> no debe cambiar el layout: .pb-shot es hijo flex y .pb-pic va en absoluto.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');

const FILES = ['components/team/MemberCard.astro', 'components/team/Tutor.astro', 'components/events/Showcase.astro'];

describe('imágenes de contenido', () => {
  for (const f of FILES) {
    it(`${f} usa <Picture> con AVIF y WebP`, () => {
      const src = read(f);
      expect(src).toMatch(/import \{ Picture \} from 'astro:assets'/);
      expect(src).not.toMatch(/<Image /);
      for (const tag of src.match(/<Picture [^>]*\/>/g) ?? []) expect(tag).toMatch(/formats=\{\['avif', 'webp'\]\}/);
    });
  }

  it('<picture> no participa en el layout (display: contents)', () => {
    expect(read('styles/global.css')).toMatch(/picture \{\s*display: contents;/);
  });
});

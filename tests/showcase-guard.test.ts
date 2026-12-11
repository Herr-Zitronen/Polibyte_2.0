// WOR-200 · La sección de proyectos realizados nunca puede desaparecer en silencio (ocurrió al ocultar KIROWEEN).
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const CONTENT = join(import.meta.dirname, '../src/content');
const front = (f: string) => readFileSync(f, 'utf8').split('---')[1] ?? '';

describe('vitrina de proyectos · guardia de contenido', () => {
  const events = readdirSync(join(CONTENT, 'events'))
    .filter((f) => f.endsWith('.md'))
    .map((f) => ({ id: f.replace(/\.md$/, ''), fm: front(join(CONTENT, 'events', f)) }));

  const published = events.filter((e) => /^showcase:\s*published\s*$/m.test(e.fm));

  // Joel (2026-12-10): sin vitrina por ahora, a propósito (no hay proyectos cargados). La guardia sigue valiendo
  // en cuanto haya proyectos: si existen, algún evento concluido tiene que publicarlos.
  const projectFiles = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
      d.isDirectory() ? projectFiles(join(dir, d.name)) : d.name.endsWith('.md') ? [d.name] : [],
    );
  const hasProjects = existsSync(join(CONTENT, 'projects')) && projectFiles(join(CONTENT, 'projects')).length > 0;

  it.runIf(hasProjects)('si hay proyectos cargados, al menos un evento concluido tiene la vitrina publicada', () => {
    const past = published.filter((e) => {
      const d = e.fm.match(/^date:\s*(\S+)/m)?.[1];
      return d && new Date(d) < new Date();
    });
    expect(past.map((e) => e.id), 'ningún evento concluido publica su vitrina: /eventos perdería la sección').not.toHaveLength(0);
  });

  it('cada vitrina publicada tiene al menos un proyecto destacado con captura', () => {
    for (const e of published) {
      const dir = join(CONTENT, 'projects', e.id);
      expect(existsSync(dir), `${e.id}: sin carpeta de proyectos`).toBe(true);
      const feat = readdirSync(dir)
        .filter((f) => f.endsWith('.md'))
        .map((f) => front(join(dir, f)))
        .filter((fm) => /^featured:\s*true\s*$/m.test(fm) && /^shotDesktop:/m.test(fm));
      expect(feat.length, `${e.id}: vitrina publicada sin destacados`).toBeGreaterThan(0);
    }
  });
});

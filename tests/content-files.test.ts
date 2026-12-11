// El contenido real (src/content) cumple sus esquemas: atrapa un YAML mal escrito o un campo inválido antes del build.
// Las fotos se validan solo como ruta (image() existe dentro de Astro); que el archivo exista, también aquí.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { z } from 'astro/zod';
import { parse } from 'yaml';
import { describe, expect, it } from 'vitest';
import { BOARD_ORDER } from '../src/lib/board';
import { eventSchema, memberSchema, siteSchema } from '../src/content/schemas';

const ROOT = resolve(import.meta.dirname, '../src/content');
const frontmatter = (p: string) => parse(readFileSync(p, 'utf8').split(/^---\s*$/m)[1] ?? '') as Record<string, unknown>;
const mdIn = (dir: string) => readdirSync(join(ROOT, dir)).filter((f) => f.endsWith('.md')).map((f) => join(ROOT, dir, f));

describe('contenido real', () => {
  it('cada evento cumple eventSchema', () => {
    const files = mdIn('events');
    expect(files.length).toBeGreaterThan(0);
    for (const f of files) expect(() => eventSchema.parse(frontmatter(f)), f).not.toThrow();
  });

  it('cada miembro cumple memberSchema y su foto existe', () => {
    for (const f of mdIn('members')) {
      const m = memberSchema(() => z.string()).parse(frontmatter(f));
      if (m.photo) expect(existsSync(resolve(dirname(f), m.photo)), `${f} → ${m.photo}`).toBe(true);
    }
  });

  it('la directiva tiene un miembro por cargo y hay tutor', () => {
    const roles = mdIn('members').map((f) => frontmatter(f)['role']);
    expect(roles.filter((r) => r !== 'Tutor').sort()).toEqual([...BOARD_ORDER].sort());
    expect(roles).toContain('Tutor');
  });

  it('site.json cumple siteSchema', () => {
    expect(() => siteSchema.parse(JSON.parse(readFileSync(join(ROOT, 'site.json'), 'utf8')))).not.toThrow();
  });
});

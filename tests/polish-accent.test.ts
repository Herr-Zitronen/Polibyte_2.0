// WOR-200 · Acento único celeste (reemplaza al amarillo y luego al verde); en fondos claros, un celeste oscuro.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const SRC = join(import.meta.dirname, '../src');
const files = (readdirSync(SRC, { recursive: true }) as string[]).filter((f) => /\.(css|astro|ts)$/.test(f) && !f.endsWith('.test.ts'));

describe('WOR-200 · acento', () => {
  it('no queda amarillo en el código', () => {
    const left = files.filter((f) => /#f2e0a0|#e8cf73|242,\s*224,\s*160/i.test(readFileSync(join(SRC, f), 'utf8')));
    expect(left).toEqual([]);
  });

  it('no queda verde en el código', () => {
    const left = files.filter((f) => /#7be3a4|123,\s*227,\s*164/i.test(readFileSync(join(SRC, f), 'utf8')));
    expect(left).toEqual([]);
  });

  it('la barra clara usa el celeste oscuro', () => {
    expect(readFileSync(join(SRC, 'styles/header.css'), 'utf8')).toMatch(/data-theme='light'\] \.pb-chip \.pb-dot[^{]*\{[^}]*var\(--pb-accent-strong\)/);
  });
});

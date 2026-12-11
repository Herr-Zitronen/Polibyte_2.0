import { describe, expect, it } from 'vitest';
import { MIN_SECTIONS, collectSections, isLightSection } from './section-nav';

describe('collectSections', () => {
  it('toma las secciones con id y nombre, en orden', () => {
    expect(
      collectSections([
        { id: 'top', label: 'Portada' },
        { id: 'que-hacemos', label: 'Qué hacemos' },
      ]),
    ).toEqual([
      { href: '#top', label: 'Portada' },
      { href: '#que-hacemos', label: 'Qué hacemos' },
    ]);
  });

  it('descarta las que no tienen id o nombre, y los id repetidos', () => {
    const out = collectSections([
      { id: 'a', label: 'A' },
      { id: '', label: 'Sin id' },
      { id: 'b', label: '  ' },
      { id: 'a', label: 'A otra vez' },
      { id: 'c', label: 'C' },
    ]);
    expect(out.map((s) => s.href)).toEqual(['#a', '#c']);
  });

  it(`con menos de ${MIN_SECTIONS} secciones no hay menú`, () => {
    expect(collectSections([{ id: 'top', label: 'Portada' }])).toEqual([]);
    expect(collectSections([])).toEqual([]);
  });
});

describe('isLightSection', () => {
  it('clara si tiene data-theme="light" o la clase pb-on-light', () => {
    expect(isLightSection({ theme: 'light', className: '' })).toBe(true);
    expect(isLightSection({ theme: undefined, className: 'pb-section pb-on-light' })).toBe(true);
    expect(isLightSection({ theme: undefined, className: 'pb-glass' })).toBe(false);
    expect(isLightSection({ theme: undefined, className: 'pb-on-lightish' })).toBe(false);
  });
});

// WOR-200 · Tarjetas con nodos (reemplazan al Panel con efectos) y líneas vivas (DESIGN §3.4).
import { expect, test } from '@playwright/test';

for (const id of ['above', 'below', 'short']) {
  test(`#${id}: cada nodo es un cuadrado de 7 px con su centro sobre la línea del borde`, async ({ page }) => {
    await page.goto('/lab/panels/');
    const card = page.locator(`#${id}`);
    await card.scrollIntoViewIfNeeded();
    const m = await card.evaluate((el) => {
      const r = el.getBoundingClientRect();
      const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius);
      return {
        r: { l: r.left, t: r.top, w: r.width, h: r.height },
        radius,
        nodes: [...el.querySelectorAll('.pb-card__n')].map((n) => {
          const b = n.getBoundingClientRect();
          return { cls: n.className, w: b.width, h: b.height, cx: b.left + b.width / 2, cy: b.top + b.height / 2 };
        }),
      };
    });
    expect(m.nodes).toHaveLength(4);
    const side: Record<string, (n: { cx: number; cy: number }) => { onLine: number; along: number; len: number }> = {
      n1: (n) => ({ onLine: n.cy - m.r.t, along: n.cx - m.r.l, len: m.r.w }),
      n2: (n) => ({ onLine: n.cx - (m.r.l + m.r.w), along: n.cy - m.r.t, len: m.r.h }),
      n3: (n) => ({ onLine: n.cy - (m.r.t + m.r.h), along: n.cx - m.r.l, len: m.r.w }),
      n4: (n) => ({ onLine: n.cx - m.r.l, along: n.cy - m.r.t, len: m.r.h }),
    };
    for (const n of m.nodes) {
      const key = n.cls.match(/n[1-4]/)![0];
      expect(n.w).toBe(7);
      expect(n.h).toBe(7);
      const s = side[key]!(n);
      // El borde ocupa 1 px hacia dentro del rectángulo: su línea media está a 0.5 px del extremo.
      const target = key === 'n1' || key === 'n4' ? 0.5 : -0.5;
      expect(Math.abs(s.onLine - target), `${key} sobre la línea`).toBeLessThanOrEqual(0.25);
      // Tramo recto: a más de radio + 3.5 px (medio nodo) de cualquier esquina.
      expect(s.along, `${key} lejos de la esquina`).toBeGreaterThanOrEqual(m.radius + 3.5);
      expect(s.len - s.along, `${key} lejos de la otra esquina`).toBeGreaterThanOrEqual(m.radius + 3.5);
    }
  });
}

test('la tarjeta marca cuándo entra y sale de pantalla', async ({ page }) => {
  await page.goto('/lab/panels/');
  const below = page.locator('#below');
  await expect(below).toHaveClass(/is-off/);
  await below.scrollIntoViewIfNeeded();
  await expect(below).toHaveClass(/is-in/);
  await expect(below).not.toHaveClass(/is-off/);
});

test('los nodos siguen visibles con movimiento reducido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/lab/panels/');
  await expect(page.locator('#above .pb-card__n').first()).toBeVisible();
});

test.describe('táctil', () => {
  test.use({ hasTouch: true });
  test('sin hover no se registra pointermove', async ({ page }) => {
    await page.addInitScript(() => {
      const real = window.matchMedia.bind(window);
      window.matchMedia = (q: string) =>
        q.includes('hover') ? ({ ...real(q), matches: q.includes('none') } as MediaQueryList) : real(q);
      const seen: string[] = [];
      (window as unknown as { __ev: string[] }).__ev = seen;
      for (const t of [document, window] as EventTarget[]) {
        const add = t.addEventListener.bind(t);
        t.addEventListener = (type: string, ...rest: [EventListenerOrEventListenerObject, AddEventListenerOptions?]) => {
          seen.push(type);
          add(type, ...rest);
        };
      }
    });
    await page.goto('/lab/panels/');
    await page.waitForLoadState('load');
    const ev = await page.evaluate(() => (window as unknown as { __ev: string[] }).__ev);
    expect(ev).not.toContain('pointermove');
  });
});

// Tarjeta E (borde de 2 px, esquinas escalonadas, sombra sólida) y líneas vivas (DESIGN §3.4).
import { expect, test } from '@playwright/test';

for (const id of ['above', 'below', 'short']) {
  test(`#${id}: tarjeta E con borde de 2 px, esquinas escalonadas y sombra sólida detrás`, async ({ page }) => {
    await page.goto('/lab/panels/');
    const card = page.locator(`#${id}`);
    await card.scrollIntoViewIfNeeded();
    const m = await card.evaluate((el) => {
      const cs = getComputedStyle(el);
      const after = getComputedStyle(el, '::after');
      return {
        border: parseFloat(cs.borderTopWidth),
        radius: parseFloat(cs.borderTopLeftRadius),
        clip: cs.clipPath,
        cast: after.backgroundColor,
        castZ: after.zIndex,
        nodes: el.querySelectorAll('.pb-card__n').length,
      };
    });
    expect(m.border).toBe(2);
    expect(m.radius).toBe(0);
    expect(m.clip).toMatch(/^polygon\(/);
    expect(m.cast).toBe('rgb(13, 20, 56)'); // --pb-navy-950
    expect(m.castZ).toBe('-1');
    expect(m.nodes).toBe(0);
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

test('con movimiento reducido la tarjeta se ve igual: no depende de movimiento', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/lab/panels/');
  await expect(page.locator('#above')).toBeVisible();
  expect(await page.locator('#above').evaluate((el) => getComputedStyle(el).clipPath)).toMatch(/^polygon\(/);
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

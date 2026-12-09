// Tarjetas planas con contorno punteado (reemplazan al Panel con efectos) y líneas vivas (DESIGN §3.4).
import { expect, test } from '@playwright/test';

for (const id of ['above', 'below', 'short']) {
  test(`#${id}: hoja plana de radio 28 con contorno punteado interior concéntrico`, async ({ page }) => {
    await page.goto('/lab/panels/');
    const card = page.locator(`#${id}`);
    await card.scrollIntoViewIfNeeded();
    const m = await card.evaluate((el) => {
      const cs = getComputedStyle(el);
      const after = getComputedStyle(el, '::after');
      return {
        radius: parseFloat(cs.borderTopLeftRadius),
        shadow: cs.boxShadow,
        dots: after.borderTopStyle,
        dotsWidth: parseFloat(after.borderTopWidth),
        dotsRadius: parseFloat(after.borderTopLeftRadius),
        inset: parseFloat(after.top),
      };
    });
    expect(m.radius).toBe(28);
    expect(m.shadow).toBe('none');
    expect(m.dots).toBe('dotted');
    expect(m.dotsWidth).toBe(2);
    // Concéntrico: radio del contorno = radio de la tarjeta − separación − borde de 1 px.
    expect(m.dotsRadius).toBe(m.radius - m.inset - 1);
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

test('el contorno punteado sigue visible con movimiento reducido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/lab/panels/');
  const style = await page.locator('#above').evaluate((el) => getComputedStyle(el, '::after').borderTopStyle);
  expect(style).toBe('dotted');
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

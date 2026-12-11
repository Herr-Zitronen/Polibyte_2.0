// H4.2 · Panel del próximo evento (DESIGN §5.1).
import { expect, test, type Page } from '@playwright/test';

/** Congela el reloj 27 días y 20 horas antes del inicio del evento que muestra el panel. */
async function freezeAt27d20h(page: Page) {
  await page.goto('/lab/next-event/');
  const iso = await page.locator('[data-countdown]').getAttribute('data-countdown');
  const start = new Date(iso!).getTime();
  await page.clock.setFixedTime(new Date(start - (27 * 24 + 20) * 3_600_000));
  await page.reload();
}

test('a 27 días y 20 horas muestra 27 : 20, el binario y Days in code', async ({ page }) => {
  await freezeAt27d20h(page);
  const panel = page.locator('#proximo');
  await expect(panel.locator('[data-cd="days"]')).toHaveText('27');
  await expect(panel.locator('[data-cd="hours"]')).toHaveText('20');
  await expect(panel.locator('[data-cd="binary"]')).toHaveText('00011011');
  await expect(panel.getByText('Days in code: 27')).toBeVisible();
  await expect(panel.getByRole('timer')).toHaveAttribute('aria-label', 'Faltan 27 días y 20 horas');
});

test('40 celdas y la actual en el acento', async ({ page }) => {
  await freezeAt27d20h(page);
  const cells = page.locator('#proximo .pb-cell');
  await expect(cells).toHaveCount(40);
  const now = page.locator('#proximo .pb-cell.now');
  await expect(now).toHaveCount(1);
  await expect(now).toHaveCSS('background-color', 'rgb(242, 210, 122)');
});

// WOR-200: sin evento con fecha, el panel se queda con «Fecha por confirmar» y el contador en guiones.
test('sin próximo evento el panel dice «Fecha por confirmar», sin cuenta regresiva', async ({ page }) => {
  await page.goto('/lab/next-event-none/');
  await expect(page.locator('#proximo.pb-panel--tbd')).toHaveCount(1);
  await expect(page.locator('#proximo .pb-pname')).toHaveText('Fecha por confirmar');
  await expect(page.locator('[data-countdown]')).toHaveCount(0);
});

test('el chip aparece en la barra al pasar el panel (solo ≥1180 px)', async ({ page }) => {
  await page.goto('/lab/next-event/');
  const chip = page.locator('.pb-hdr .pb-chip');
  await expect(chip).toBeHidden();
  await page.locator('#proximo').evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().bottom + window.scrollY + 50, behavior: 'instant' }));
  const wide = page.viewportSize()!.width >= 1180;
  if (wide) {
    await expect(chip).toBeVisible();
    // Al volver arriba se oculta.
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect(chip).toBeHidden();
  } else {
    await page.waitForTimeout(500);
    await expect(chip).toBeHidden();
  }
});

test('el chip no pisa el menú: como mucho la mitad de su columna, título con "…" (≥1180 px)', async ({ page }) => {
  test.skip(page.viewportSize()!.width < 1180, 'el chip solo existe desde 1180 px');
  await page.goto('/');
  const chip = page.locator('.pb-hdr .pb-chip');
  test.skip((await chip.count()) === 0, 'sin próximo evento no hay chip');
  await page.locator('#proximo').evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().bottom + window.scrollY + 50, behavior: 'instant' }));
  await expect(chip).toBeVisible();
  await expect(chip).toHaveCSS('transform', 'none', { timeout: 3000 });
  const c = (await chip.boundingBox())!;
  const nav = (await page.locator('.pb-hdr .pb-nav').boundingBox())!;
  const right = (await page.locator('.pb-hdr .pb-right').boundingBox())!;
  expect(c.x, 'el chip empieza después del menú').toBeGreaterThanOrEqual(nav.x + nav.width);
  expect(c.width).toBeLessThanOrEqual(right.width / 2 + 1);
  await expect(chip.locator('.pb-chip-t')).toHaveCSS('text-overflow', 'ellipsis');
});

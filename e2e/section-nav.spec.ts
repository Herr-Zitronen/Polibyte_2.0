// Menú de líneas lateral (DESIGN §3.9): se arma con las secciones data-nav y marca la sección del centro.
import { expect, test } from '@playwright/test';

test('a 1440 px: una línea por sección, la activa sigue al scroll y el clic lleva a la sección', async ({ page }) => {
  test.skip(page.viewportSize()!.width < 1400, 'solo con margen libre a la izquierda (≥1400 px)');
  await page.goto('/');
  const nav = page.locator('nav.pb-snav');
  await expect(nav).toBeVisible();
  const links = nav.locator('a');
  expect(await links.count()).toBe(await page.locator('section[id][data-nav]').count());
  await expect(links.first()).toHaveAttribute('aria-current', 'true');
  await expect(links.first()).toHaveAttribute('aria-label', 'Portada');
  await nav.locator('a[href="#que-hacemos"]').click();
  await expect(nav.locator('a[href="#que-hacemos"]')).toHaveAttribute('aria-current', 'true', { timeout: 5000 });
  await expect(links.first()).not.toHaveAttribute('aria-current', 'true');
  // Sobre una sección clara, la línea activa va en tinta.
  await expect(nav).toHaveAttribute('data-theme', 'light');
});

test('por debajo de 1400 px no se ve (no tapa el texto)', async ({ page }) => {
  test.skip(page.viewportSize()!.width >= 1400, 'solo anchos estrechos');
  await page.goto('/');
  await expect(page.locator('nav.pb-snav')).toBeHidden();
});

// H5.4 · Archivo por año (DESIGN §5). Fixtures en /lab/archive.
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from '@playwright/test';

test('encabezados de año en orden descendente', async ({ page }) => {
  await page.goto('/lab/archive/');
  const a = page.locator('#archivo');
  await expect(a.getByRole('heading', { level: 2, name: 'Archivo' })).toBeVisible();
  await expect(a.getByRole('heading', { level: 3 })).toHaveText(['2026', '2025']);
});

test('"Ver proyectos" solo en eventos con vitrina publicada', async ({ page }) => {
  await page.goto('/lab/archive/');
  const btns = page.locator('#archivo').getByRole('link', { name: 'Ver proyectos' });
  await expect(btns).toHaveCount(1);
  await expect(page.locator('#archivo .pb-arow', { hasText: 'Hackathon ESPOCH' }).getByRole('link', { name: 'Ver proyectos' })).toBeVisible();
});

test('línea viva en cada año', async ({ page }) => {
  await page.goto('/lab/archive/');
  const years = page.locator('#archivo .pb-year');
  await expect(years).toHaveCount(2);
  for (const y of await years.all()) await expect(y.locator(':scope > .pb-hl')).toHaveCount(1);
});

// El archivo solo existe con eventos concluidos (sin ellos, /eventos/ no lo pinta). Se decide con el contenido real.
const hasPastEvents = readdirSync(resolve(import.meta.dirname, '../src/content/events'))
  .filter((f) => f.endsWith('.md'))
  .some((f) => {
    const d = readFileSync(resolve(import.meta.dirname, '../src/content/events', f), 'utf8').match(/^date:\s*(\S+)/m)?.[1];
    return d !== undefined && new Date(`${d}T23:59:59-05:00`) < new Date();
  });

test('la página /eventos/ incluye el archivo si hay eventos concluidos (y si no, no lo pinta)', async ({ page }) => {
  await page.goto('/eventos/');
  if (hasPastEvents) await expect(page.locator('#archivo .pb-year').first()).toBeVisible();
  else await expect(page.locator('#archivo')).toHaveCount(0);
});

test('el año cabe en su columna sin tocar la línea vertical', async ({ page }) => {
  test.skip(page.viewportSize()!.width <= 960, 'en móvil el año va apilado sobre sus filas');
  await page.goto('/lab/archive/');
  for (const yl of await page.locator('#archivo .pb-yl').all()) {
    const { text, box } = await yl.evaluate((el) => {
      const range = document.createRange();
      range.selectNodeContents(el);
      // El rango incluye la cruz decorativa (posición absoluta): solo cuenta el nodo de texto.
      const node = [...el.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && n.textContent!.trim())!;
      range.selectNodeContents(node);
      return { text: range.getBoundingClientRect().right, box: el.getBoundingClientRect().right };
    });
    // Debe quedar al menos 16 px entre el último dígito y la línea de la columna.
    expect(box - text).toBeGreaterThanOrEqual(16);
  }
});

// H7.1 · Directiva. La página real (/equipo/) para el layout; /lab/board/ fija miembros con y sin redes.
import { expect, test } from "@playwright/test";

type Box = { x: number; y: number; width: number; height: number };
const boxes = async (page: import("@playwright/test").Page): Promise<Box[]> => {
  const cards = page.locator("#directiva .pb-mem");
  await expect(cards).toHaveCount(6);
  return Promise.all((await cards.all()).map(async (c) => (await c.boundingBox())!));
};
const at = (b: Box[], i: number): Box => b[i]!;
/** Filas por su y (±1 px), de arriba abajo. */
const rows = (b: Box[]): Box[][] => {
  const out: Box[][] = [];
  for (const x of [...b].sort((p, q) => p.y - q.y)) {
    const row = out.find((r) => Math.abs(r[0]!.y - x.y) <= 1);
    if (row) row.push(x);
    else out.push([x]);
  }
  return out;
};

test("orden por cargo", async ({ page }) => {
  await page.goto("/equipo/");
  await expect(page.locator("#directiva .pb-role")).toHaveText([
    "Presidencia",
    "Vicepresidencia",
    "Secretaría",
    "Tesorería",
    "Webmaster",
    "Dirección creativa",
  ]);
});

test("1440: dos filas de 3, todas del mismo tamaño", async ({ page }) => {
  test.skip(page.viewportSize()!.width !== 1440, "solo 1440");
  await page.goto("/equipo/");
  const b = await boxes(page);
  for (const x of b) {
    expect(Math.abs(x.width - at(b, 0).width)).toBeLessThanOrEqual(1);
    expect(Math.abs(x.height - at(b, 0).height)).toBeLessThanOrEqual(1);
  }
  expect(rows(b).map((r) => r.length)).toEqual([3, 3]);
  // La segunda fila arranca alineada con la primera (sin desplazamiento de "fila incompleta").
  expect(Math.abs(at(b, 3).x - at(b, 0).x)).toBeLessThanOrEqual(1);
});

test("390: dos por fila, tres filas completas (PR B)", async ({ page }) => {
  test.skip(page.viewportSize()!.width !== 390, "solo 390");
  await page.goto("/equipo/");
  const b = await boxes(page);
  expect(rows(b).map((r) => r.length)).toEqual([2, 2, 2]);
  expect(Math.abs(at(b, 4).x - at(b, 0).x)).toBeLessThanOrEqual(1);
});

test("miembro sin foto: SVG de iniciales en pixel art con nombre accesible", async ({
  page,
}) => {
  await page.goto("/lab/board/");
  const ini = page.locator(".pb-mem").first().locator("svg.pb-ini");
  await expect(ini).toHaveAttribute("role", "img");
  await expect(ini).toHaveAttribute(
    "aria-label",
    "Iniciales de María José Pérez",
  );
  expect(await ini.locator("rect").count()).toBeGreaterThan(5);
});

test("redes: los 3 enlaces con el mismo estilo; si falta uno, no aparece", async ({
  page,
}) => {
  await page.goto("/lab/board/");
  const full = page.locator(".pb-mem").first().locator(".pb-social a");
  await expect(full).toHaveText(["Instagram", "LinkedIn", "GitHub"]);
  const styles = await full.evaluateAll((els) =>
    els.map((e) => {
      const s = getComputedStyle(e);
      return [
        e.className,
        s.fontSize,
        s.fontWeight,
        s.color,
        s.textDecorationLine,
        s.fontFamily,
      ].join("|");
    }),
  );
  expect(new Set(styles).size).toBe(1);
  await expect(
    page.locator(".pb-mem").nth(1).locator(".pb-social a"),
  ).toHaveText(["GitHub"]);
});

test("captura de la directiva", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/equipo/");
  await page.evaluate(() => document.fonts.ready);
  // La barra fija se superpone al recorte según el scroll: se oculta para una captura estable.
  await page.addStyleTag({ content: ".pb-hdr { display: none !important; }" });
  await expect(page.locator("#directiva")).toHaveScreenshot("directiva.png");
});

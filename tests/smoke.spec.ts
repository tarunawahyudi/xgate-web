import { expect, test, type Page } from "@playwright/test";
import { site } from "../src/config/site";

const base = site.basePath;
const pages = ["/", "/kebijakan-privasi/", "/syarat-ketentuan/", "/terima-kasih/"];

function trackConsole(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

for (const path of pages) {
  test(`halaman ${path} tampil tanpa error console`, async ({ page }) => {
    const errors = trackConsole(page);
    const res = await page.goto(`${base}${path}`);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });
}

test("istilah internal Gateway tidak tampil ke klien", async ({ page }) => {
  await page.goto(`${base}/`);
  expect(await page.content()).not.toMatch(/gateway/i);
});

test("disclaimer Kemenkes ada di Syarat & Ketentuan", async ({ page }) => {
  await page.goto(`${base}/syarat-ketentuan/`);
  await expect(page.locator("main")).toContainText("bukan bagian dari Kementerian Kesehatan Republik Indonesia");
});

test("tombol WhatsApp melayang menampilkan teks saat hover dan fokus keyboard", async ({ page, isMobile }) => {
  test.skip(isMobile, "tombol hanya tampil di desktop");
  await page.goto(`${base}/`);
  const button = page.locator('[data-cta="float-whatsapp"]');
  const label = button.getByText("Chat dengan kami via WhatsApp");
  await expect(label).toBeHidden();
  await button.hover();
  await expect(label).toBeVisible();
  await page.mouse.move(0, 0);
  await expect(label).toBeHidden();
  await page.keyboard.press("Tab");
  await button.focus();
  await expect(label).toBeVisible();
});

test("tautan jangkar footer menuju section yang ada", async ({ page }) => {
  await page.goto(`${base}/`);
  const hrefs = await page
    .locator('footer nav a[href*="#"]')
    .evaluateAll((els) => els.map((e) => e.getAttribute("href")!));
  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of hrefs) await expect(page.locator(`section#${href.split("#")[1]}`)).toHaveCount(1);
});

test("semua tautan WhatsApp mengarah ke wa.me dengan pesan", async ({ page }) => {
  await page.goto(`${base}/`);
  const links = page.locator('a[href^="https://wa.me/"]');
  expect(await links.count()).toBeGreaterThan(0);
  for (const href of await links.evaluateAll((els) => els.map((e) => e.getAttribute("href")))) {
    expect(href).toContain(`wa.me/${site.whatsappNumber}?text=`);
  }
});

test("setiap CTA punya data-cta dan tujuan jangkar yang ada", async ({ page }) => {
  await page.goto(`${base}/`);
  const ctas = await page
    .locator("[data-cta]")
    .evaluateAll((els) =>
      els
        .filter((e) => e.tagName === "A")
        .map((e) => ({ cta: e.getAttribute("data-cta"), href: e.getAttribute("href") })),
    );
  expect(ctas.length).toBeGreaterThan(0);
  for (const { cta, href } of ctas) {
    expect(cta, "data-cta kosong").toBeTruthy();
    expect(href, `${cta} tanpa href`).toBeTruthy();
    const hash = href!.split("#")[1];
    if (hash && href!.startsWith(`${base}/`)) {
      await expect(page.locator(`#${hash}`), `${cta} → #${hash}`).toHaveCount(1);
    }
  }
});

test("tautan navigasi header menuju section yang ada", async ({ page }) => {
  await page.goto(`${base}/`);
  const hrefs = await page.locator("header nav a").evaluateAll((els) => els.map((e) => e.getAttribute("href")));
  for (const href of hrefs) {
    const hash = href!.split("#")[1];
    await expect(page.locator(`#${hash}`)).toHaveCount(1);
  }
});

test.describe("mobile", () => {
  test.skip(({ isMobile }) => !isMobile, "khusus mobile");

  test("bottom sheet menu terbuka, navigasi, lalu tertutup", async ({ page }) => {
    await page.goto(`${base}/`);
    await page.getByRole("button", { name: "Buka menu" }).click();
    const sheet = page.locator("dialog#menu-sheet");
    await expect(sheet).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(sheet).toBeHidden();
    await page.getByRole("button", { name: "Buka menu" }).click();
    await sheet.getByRole("link", { name: "FAQ" }).click();
    await expect(sheet).toBeHidden();
    await expect(page).toHaveURL(/#faq$/);
  });

  test("bar aksi bawah muncul setelah hero terlewati", async ({ page }) => {
    await page.goto(`${base}/`);
    const bar = page.locator('[data-cta="bar-konsultasi"]');
    await expect(bar).not.toBeInViewport();
    await page.evaluate(() => window.scrollTo(0, 1400));
    await expect(bar).toBeInViewport();
  });

  test("tidak ada overflow horizontal", async ({ page }) => {
    await page.goto(`${base}/`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
  });
});

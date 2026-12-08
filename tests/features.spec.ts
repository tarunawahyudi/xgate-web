import { expect, test } from "@playwright/test";
import { site } from "../src/config/site";
import { faq } from "../src/content/faq";

const base = site.basePath;

test("JSON-LD valid: Organization, Service, FAQPage identik dengan FAQ yang terlihat", async ({ page }) => {
  await page.goto(`${base}/`);
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const types = blocks.flatMap((b) => {
    const d = JSON.parse(b);
    return (Array.isArray(d) ? d : [d]).map((x) => x["@type"]);
  });
  expect(types).toEqual(expect.arrayContaining(["Organization", "Service", "FAQPage"]));
  const faqLd = blocks
    .map((b) => JSON.parse(b))
    .flat()
    .find((x) => x["@type"] === "FAQPage");
  expect(faqLd.mainEntity).toHaveLength(faq.items.length);
  for (const item of faq.items) await expect(page.locator("#faq summary", { hasText: item.q })).toHaveCount(1);
  expect(JSON.stringify(blocks)).not.toContain("aggregateRating");
});

test("satu h1, lang id, canonical, OG image", async ({ page }) => {
  await page.goto(`${base}/`);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${site.url}/`);
  const og = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect(og).toContain(`${base}/opengraph-image`);
  const res = await page.request.get(new URL(og!).pathname);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("image/png");
});

test("halaman terima kasih di-noindex", async ({ page }) => {
  await page.goto(`${base}/terima-kasih/`);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

test("sitemap, robots, manifest tersedia", async ({ request }) => {
  const sm = await request.get(`${base}/sitemap.xml`);
  expect(sm.status()).toBe(200);
  expect(await sm.text()).toContain(`${site.url}/kebijakan-privasi/`);
  const rb = await request.get(`${base}/robots.txt`);
  expect(await rb.text()).toContain("Sitemap:");
  const mf = await request.get(`${base}/manifest.webmanifest`);
  expect((await mf.json()).icons.length).toBeGreaterThanOrEqual(3);
});

test("404 custom tampil", async ({ page }) => {
  const res = await page.goto(`${base}/halaman-tidak-ada/`);
  expect(res?.status()).toBe(404);
  await expect(page.locator("h1")).toContainText("tidak ditemukan");
});

test("FAQ akordeon bisa dibuka dengan keyboard", async ({ page }) => {
  await page.goto(`${base}/`);
  const first = page.locator("#faq details").first();
  await first.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(first).toHaveAttribute("open", "");
  await expect(first.getByText(faq.items[0].a)).toBeVisible();
});

test("simulasi demo berjalan sampai status Terkirim", async ({ page }) => {
  await page.goto(`${base}/`);
  const demo = page.locator("#demo");
  await demo.getByRole("button", { name: "Putar simulasi" }).click();
  await expect(demo.getByText("Terkirim", { exact: true })).toBeVisible({ timeout: 8000 });
  await expect(demo.getByRole("button", { name: "Putar ulang" })).toBeVisible({ timeout: 8000 });
});

test.describe("form cek kepatuhan", () => {
  test("validasi inline saat kosong dan nomor WA salah", async ({ page }) => {
    await page.goto(`${base}/`);
    const form = page.locator("#kontak form");
    await form.getByRole("button", { name: /Jadwalkan Cek Gratis/ }).click();
    await expect(form.getByText("Bagian ini wajib diisi.").first()).toBeVisible();
    await expect(form.locator('[name="name"]')).toHaveAttribute("aria-invalid", "true");
    await form.locator('[name="whatsapp"]').fill("12345");
    await form.locator('[name="whatsapp"]').blur();
    await expect(form.getByText(/nomor WhatsApp yang valid/)).toBeVisible();
  });

  test("fallback WhatsApp: membuka wa.me berisi isian lalu ke /terima-kasih", async ({ page, context }) => {
    test.skip(!!site.formEndpoint, "endpoint form aktif");
    await page.goto(`${base}/`);
    const form = page.locator("#kontak form");
    await form.locator('[name="name"]').fill("Dr. Uji Coba");
    await form.locator('[name="role"]').fill("Direktur");
    await form.locator('[name="facility"]').fill("RS Contoh");
    await form.locator('[name="city"]').fill("Semarang");
    await form.locator('[name="whatsapp"]').fill("0812 3456 7890");
    await page.waitForTimeout(2700); // batas waktu minimal pengisian (anti-spam)
    const popupPromise = context.waitForEvent("page");
    await form.getByRole("button", { name: /Jadwalkan Cek Gratis/ }).click();
    const popup = await popupPromise;
    // wa.me bisa langsung dialihkan ke api.whatsapp.com; yang penting isiannya terbawa.
    const url = decodeURIComponent(popup.url().replace(/\+/g, " "));
    expect(url).toMatch(/wa\.me|whatsapp\.com/);
    expect(url).toContain("RS/Klinik: RS Contoh");
    expect(url).toContain("WhatsApp: 6281234567890");
    await popup.close();
    await expect(page).toHaveURL(/\/terima-kasih\/$/);
  });
});

test.describe("mobile", () => {
  test.skip(({ isMobile }) => !isMobile, "khusus mobile");

  test("segmented control Sebelum/Sesudah berganti panel", async ({ page }) => {
    await page.goto(`${base}/`);
    const tabBefore = page.getByRole("tab", { name: "Sebelum" });
    await tabBefore.click();
    await expect(page.locator("#ba-panel-sebelum")).toBeVisible();
    await expect(page.locator("#ba-panel-sesudah")).toBeHidden();
    await page.keyboard.press("ArrowRight");
    await expect(page.locator("#ba-panel-sesudah")).toBeVisible();
  });

  test("carousel gejala: titik indikator menggulir ke kartu", async ({ page }) => {
    await page.goto(`${base}/`);
    const list = page.locator("#gejala-list");
    await list.scrollIntoViewIfNeeded();
    await page.getByRole("button", { name: "Tampilkan gejala 03" }).click();
    await expect.poll(() => list.evaluate((el) => el.scrollLeft)).toBeGreaterThan(200);
  });
});

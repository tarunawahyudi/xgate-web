import { expect, test, type Page } from "@playwright/test";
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

test.describe("form konsultasi", () => {
  test("validasi inline saat kosong dan nomor WA salah", async ({ page }) => {
    await page.goto(`${base}/`);
    const form = page.locator("#kontak form");
    await form.getByRole("button", { name: /Jadwalkan Konsultasi/ }).click();
    await expect(form.getByText("Bagian ini wajib diisi.").first()).toBeVisible();
    await expect(form.locator('[name="name"]')).toHaveAttribute("aria-invalid", "true");
    await form.locator('[name="whatsapp"]').fill("12345");
    await form.locator('[name="whatsapp"]').blur();
    await expect(form.getByText(/nomor WhatsApp yang valid/)).toBeVisible();
  });

  /** Widget Turnstile tiruan: langsung memberi token yang diminta. */
  async function stubTurnstile(page: Page, token: string | null) {
    await page.route("https://challenges.cloudflare.com/**", (route) =>
      route.fulfill({
        contentType: "text/javascript",
        body: `window.turnstile = { render: (_, o) => { ${token ? `setTimeout(() => o.callback("${token}"), 0);` : ""} return "w"; }, remove() {} };`,
      }),
    );
  }

  async function fillAndSubmit(page: Page, facility = "RS Contoh") {
    await page.goto(`${base}/`);
    const form = page.locator("#kontak form");
    await form.locator('[name="name"]').fill("Dr. Uji Coba");
    await form.locator('[name="role"]').fill("Direktur");
    await form.locator('[name="facility"]').fill(facility);
    await form.locator('[name="city"]').fill("Semarang");
    await form.locator('[name="whatsapp"]').fill("0812 3456 7890");
    await form.getByLabel(/SIMRS yang dipakai/).selectOption("SIMRS Khanza");
    await page.waitForTimeout(2700); // batas waktu minimal pengisian (anti-spam)
    await form.getByRole("button", { name: /Jadwalkan Konsultasi/ }).click();
    return form;
  }

  test("terkirim ke email lalu ke /terima-kasih, tanpa membuka WhatsApp", async ({ page, context }) => {
    await stubTurnstile(page, "token-valid");
    const sent = page.waitForRequest((r) => r.url().includes("/api/kontak"));
    await fillAndSubmit(page);
    expect((await sent).postDataJSON()).toMatchObject({ simrs: "SIMRS Khanza" });
    await expect(page).toHaveURL(/\/terima-kasih\/$/);
    expect(context.pages()).toHaveLength(1);
  });

  test("tidak terkirim sebelum captcha selesai", async ({ page }) => {
    await stubTurnstile(page, null);
    const form = await fillAndSubmit(page);
    await expect(form.getByText(/Selesaikan verifikasi keamanan/)).toBeVisible();
  });

  test("captcha ditolak server: pesan jelas dan isian tidak hilang", async ({ page }) => {
    await stubTurnstile(page, "token-palsu");
    const form = await fillAndSubmit(page);
    await expect(form.getByText(/Verifikasi keamanan tidak berhasil/)).toBeVisible();
    await expect(form.locator('[name="name"]')).toHaveValue("Dr. Uji Coba");
  });

  test("Resend gagal: menawarkan alamat email", async ({ page }) => {
    await stubTurnstile(page, "token-valid");
    const form = await fillAndSubmit(page, "RESEND-GAGAL");
    await expect(form.getByText(/Formulir gagal terkirim/)).toContainText(site.email);
  });

  test("skrip captcha terblokir: pesan jelas", async ({ page }) => {
    await page.route("https://challenges.cloudflare.com/**", (route) => route.abort());
    const form = await fillAndSubmit(page);
    await expect(form.getByText(/Verifikasi keamanan gagal dimuat/)).toBeVisible();
  });

  test("API menolak isian tidak valid dan permintaan tanpa token", async ({ request }) => {
    const lead = { name: "A", role: "B", facility: "C", city: "D", whatsapp: "081234567890", simrs: "" };
    const post = (data: unknown) => request.post(`${base}/api/kontak/`, { data });
    expect((await post({ ...lead, whatsapp: "123", token: "token-valid" })).status()).toBe(400);
    expect((await post({ ...lead, name: "x".repeat(121), token: "token-valid" })).status()).toBe(400);
    expect((await post(lead)).status()).toBe(403);
    expect((await post({ ...lead, token: "token-palsu" })).status()).toBe(403);
    expect((await post({ ...lead, token: "token-valid" })).status()).toBe(200);
  });
});

test("tabel perbandingan layanan vs aplikasi tampil", async ({ page }) => {
  await page.goto(`${base}/`);
  const table = page.locator("#mengapa table");
  await expect(table).toBeVisible();
  expect(await table.locator("tbody tr").count()).toBeGreaterThanOrEqual(3);
});

test("section untuk siapa menampilkan lima jenis faskes", async ({ page }) => {
  await page.goto(`${base}/`);
  const section = page.locator("#untuk-siapa");
  await expect(section).toBeVisible();
  await expect(section.locator("li")).toHaveCount(5);
  await expect(section).toContainText("vendor yang sudah tidak aktif");
});

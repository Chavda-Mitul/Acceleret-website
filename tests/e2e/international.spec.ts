import { expect, test } from "@playwright/test";
import { products } from "../../src/content/products";

/*
 * The international-buyer changes of 21 Dec 2026: the trust block, booking links,
 * working across time zones, the FAQ, founders, Kliently, and the case studies
 * added by migration 20261221_120000 (which runs in every database, CI included).
 */

const BOOKING = "https://calendar.app.google/MKBYRMV8bK42tfZb7";

test("the home page title and trust block speak to buyers abroad", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/US, UK & Gulf/);
  const trust = page.locator(".trust");
  await expect(trust.getByRole("heading", { name: "Built in Surat. Now onboarding international clients." })).toBeVisible();
  for (const value of ["Hundreds", "Since 2020", "25+"]) {
    await expect(trust.locator(".facts__value", { hasText: value })).toHaveCount(1);
  }
  // The founders withdrew the "20+ systems shipped" count on 21 Dec 2026.
  await expect(trust).not.toContainText("systems shipped");
});

test("search engines are told the same markets the trust block names", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".trust")).toContainText("teams in India, North America, the UK, Europe and the Gulf that");
  const jsonLd = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((t) => JSON.parse(t));
  const org = jsonLd.find((d) => d["@type"] === "Organization");
  const markets = ["India", "North America", "UK", "Europe", "Gulf"];
  expect(org?.areaServed).toEqual(markets);
  expect(org?.contactPoint?.areaServed).toEqual(markets);
});

test("the contact page's share card shows the page's own heading and CTA", async ({ page, request }) => {
  await page.goto("/contact");
  const heading = "Tell us what runs on WhatsApp, email and Excel today.";
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute("content", heading);
  const image = await page.locator('meta[property="og:image"]').getAttribute("content");
  const res = await request.get(new URL(image ?? "", page.url()).pathname);
  expect(res.headers()["content-type"]).toBe("image/png");
});

test("every booking button opens Google Calendar in a new tab", async ({ page, isMobile }) => {
  await page.goto("/");
  const links = page.locator(`a[href="${BOOKING}"]`);
  // header (desktop), hero, time zones and the closing band; the menu's copy only exists once opened
  expect(await links.count()).toBeGreaterThanOrEqual(isMobile ? 3 : 4);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
  }
});

test("how we work explains time zones, and its FAQ opens and carries structured data", async ({ page }) => {
  await page.goto("/how-we-work");
  const table = page.locator(".zones__table");
  await expect(table.getByRole("rowheader", { name: /London/ })).toBeVisible();
  await expect(table.getByRole("cell", { name: "9:00am to 3:30pm (to 4:30pm in summer)" })).toBeVisible();

  const nda = page.locator("#faq-nda");
  await nda.locator("summary").scrollIntoViewIfNeeded();
  await expect(nda.getByText("Yes. We are happy to sign your NDA")).toBeHidden();
  await nda.locator("summary").click();
  await expect(nda.getByText("Yes. We are happy to sign your NDA")).toBeVisible();

  const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
  const faq = jsonLd.map((t) => JSON.parse(t)).find((d) => d["@type"] === "FAQPage");
  expect(faq?.mainEntity?.length).toBeGreaterThanOrEqual(8);
});

test("home shows a short FAQ that links to the full list", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".faq__item")).toHaveCount(4);
  await expect(page.locator(".faq").getByRole("link", { name: "All questions" })).toHaveAttribute(
    "href",
    "/how-we-work#faq-title",
  );
});

test("the founders appear with their photos, roles and LinkedIn profiles", async ({ page }) => {
  await page.goto("/team");
  for (const [name, line, linkedin] of [
    ["Shivanshu Mishra", "Leads clients and operations.", "https://www.linkedin.com/in/theshivanshumishra/"],
    ["Abhishek Mishra", "Leads engineering and product.", "https://www.linkedin.com/in/theabhishekmishra/"],
  ]) {
    const person = page.locator(".person", { has: page.getByRole("heading", { name }) });
    await expect(person.getByText(line)).toBeVisible();
    await expect(person.locator("a.person__link")).toHaveAttribute("href", linkedin);
    const photo = person.getByRole("img", { name });
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth)).toBeGreaterThan(0);
  }
  await expect(page.getByText("Techgeekz, then Innodify, now Acceleret")).toBeVisible();
});

test("products names Kliently and links to its site", async ({ page }) => {
  await page.goto("/products");
  await expect(page.getByRole("heading", { name: "Kliently", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: /Visit kliently\.in/ })).toHaveAttribute("href", "https://kliently.in");
});

test("products explains what Kliently does, with screens that load", async ({ page }) => {
  await page.goto("/products");
  for (const feature of products[0].features) {
    await expect(page.getByRole("heading", { level: 3, name: feature.title })).toBeVisible();
    const screen = page.getByRole("img", { name: feature.image.alt });
    await screen.scrollIntoViewIfNeeded();
    await expect.poll(() => screen.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth)).toBeGreaterThan(0);
  }
  await expect(page.getByRole("link", { name: /Book a Kliently demo/ })).toHaveAttribute("href", "https://kliently.in/demo");
  await expect(page.getByRole("link", { name: /See Kliently pricing/ })).toHaveAttribute("href", "https://kliently.in/pricing");

  // Off the site by decision (knowledge-base/content.md): the partner agency's name, and prices.
  const text = await page.locator("main").innerText();
  expect(text).not.toMatch(/Sai World/i);
  expect(text).not.toContain("₹");
});

test("the new case studies are published and no quote credits Innodify", async ({ request, page }) => {
  const res = await request.get("/api/case-studies?limit=100&depth=0");
  expect(res.ok()).toBe(true);
  const { docs } = (await res.json()) as { docs: { slug: string; quote?: { text?: string | null } }[] };
  const slugs = docs.map((d) => d.slug);
  for (const slug of ["travel-nexus-portal", "masti-tours-crm", "website-recovery-and-hardening", "nitya-travels-fleet"]) {
    expect(slugs).toContain(slug);
  }
  expect(docs.filter((d) => d.quote?.text?.includes("Innodify"))).toEqual([]);

  await page.goto("/case-studies/travel-nexus-portal");
  await expect(page.getByRole("heading", { level: 1, name: /1,200\+ travel businesses/ })).toBeVisible();
  await expect(page.locator(".case__value", { hasText: "1,286" })).toBeVisible();
});

test("the new case studies show their designed covers", async ({ page }) => {
  for (const slug of ["travel-nexus-portal", "masti-tours-crm", "website-recovery-and-hardening", "nitya-travels-fleet"]) {
    await page.goto(`/case-studies/${slug}`);
    const cover = page.locator(".case__cover img");
    await expect(cover).toHaveAttribute("src", new RegExp(slug));
    await expect.poll(() => cover.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth)).toBeGreaterThan(0);
    // Payload adds "-1", "-2"… when a file of that name is already in media/
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      new RegExp(`${slug}(-\\d+)?-1200x630`),
    );
  }
});

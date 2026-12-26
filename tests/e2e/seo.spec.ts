import { expect, test, type Page } from "@playwright/test";
import { caseStudyTitle, seo } from "../../src/content/seo";
import { servicesForTags } from "../../src/content/services";

/*
 * On-page SEO: what a search engine reads on each page. None of it depends on
 * the screen, so it runs once, on desktop.
 */

const ORIGIN = "https://acceleret.com";
const pages = ["/", "/services", "/how-we-work", "/products", "/case-studies", "/blog", "/team", "/contact", "/privacy"];

/** Every JSON-LD block on the page, parsed. A block that isn't valid JSON fails the test. */
async function structuredData(page: Page) {
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  return blocks.map((b) => JSON.parse(b) as Record<string, unknown>);
}

test.describe("on-page SEO", () => {
  test.skip(({ isMobile }) => isMobile, "markup is the same on every screen");

  for (const path of pages) {
    test(`${path} has a title, description and canonical that fit a search result`, async ({ page }) => {
      await page.goto(path);

      // Google cuts titles off near 60 characters and descriptions near 160.
      const title = await page.title();
      expect(title).toContain("Acceleret");
      expect(title.length).toBeGreaterThanOrEqual(20);
      expect(title.length).toBeLessThanOrEqual(60);

      const description = (await page.locator('meta[name="description"]').getAttribute("content")) ?? "";
      expect(description.length).toBeGreaterThanOrEqual(120);
      expect(description.length).toBeLessThanOrEqual(160);

      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${ORIGIN}${path === "/" ? "" : path}`);
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", title);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /.+/);
      await expect(page.locator('meta[name="robots"]')).toHaveCount(0); // nothing tells search engines to stay away
    });

    test(`${path} carries valid structured data`, async ({ page }) => {
      await page.goto(path);
      const data = await structuredData(page);
      expect(data.length).toBeGreaterThan(0);
      for (const block of data) expect(block["@context"]).toBe("https://schema.org");
      const types = data.map((d) => d["@type"]);
      // Home is the top of every trail; each page below it says where it sits.
      if (path === "/") expect(types).toEqual(expect.arrayContaining(["Organization", "WebSite"]));
      else expect(types).toContain("BreadcrumbList");
    });
  }

  test("a title entered at /admin replaces the built-in one, and an empty field keeps it", async ({ page }) => {
    await page.goto("/privacy");
    const title = await page.title();
    test.skip(title === seo.privacy.title, "no edited page title in this database (src/scripts/seed-ci.ts adds one)");
    expect(title).toBe("How we handle your details | Acceleret");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", seo.privacy.description);
    await page.goto("/team");
    await expect(page).toHaveTitle(seo.team.title);
  });

  test("page titles can't be read or changed without signing in", async ({ request }) => {
    expect((await request.get("/api/page-seo")).status()).toBe(403);
    expect((await request.patch("/api/page-seo/1", { data: { title: "Not allowed | Acceleret" } })).status()).toBe(403);
  });

  test("no two pages share a title or a description", () => {
    const entries = Object.values(seo);
    expect(new Set(entries.map((e) => e.title)).size).toBe(entries.length);
    expect(new Set(entries.map((e) => e.description)).size).toBe(entries.length);
  });

  test("/services describes each service, under a heading that names it", async ({ page }) => {
    await page.goto("/services");
    const list = (await structuredData(page)).find((d) => d["@type"] === "ItemList");
    const items = (list?.itemListElement ?? []) as { item: { "@type": string; name: string; url: string } }[];
    expect(items.map((i) => i.item.name)).toEqual([
      "CRM systems",
      "ERP systems",
      "Workflow automation",
      "AI-assisted processes",
      "Web portals and apps",
      "Integrations",
    ]);
    expect(items.every((i) => i.item["@type"] === "Service" && i.item.url.startsWith(`${ORIGIN}/services#`))).toBe(true);

    // "for example" six times over tells a screen reader or a crawler nothing.
    const headings = await page.locator(".svc-section h3").allTextContents();
    expect(new Set(headings).size).toBe(6);
    expect(headings[0]).toBe("CRM systems, for example");
  });

  test("/contact gives the office address and phone to local search", async ({ page }) => {
    await page.goto("/contact");
    const office = (await structuredData(page)).find((d) => d["@type"] === "ProfessionalService");
    expect(office?.telephone).toBeTruthy();
    expect((office?.address as Record<string, string>).streetAddress).toBeTruthy();
    expect((office?.address as Record<string, string>).addressLocality).toBe("Surat");
  });

  test("a case study is marked up as an article and links onward", async ({ page }) => {
    await page.goto("/case-studies");
    const links = page.locator(".work-card__link");
    const published = await links.count();
    test.skip(!published, "no published case studies");
    await page.goto((await links.first().getAttribute("href"))!);

    const types = (await structuredData(page)).map((d) => d["@type"]);
    expect(types).toEqual(expect.arrayContaining(["Article", "BreadcrumbList"]));
    expect((await page.title()).length).toBeLessThanOrEqual(70);

    // With more than one published, each points at others, so none is a dead end.
    if (published > 1) await expect(page.locator(".case__more .work-card__link").first()).toBeVisible();
  });

  test("a case study and the service it is tagged as link to each other", async ({ page }) => {
    await page.goto("/services");
    const inPractice = page.locator(".svc-section__case a").first();
    test.skip(!(await inPractice.count()), "no case study is tagged as a service");
    const section = await inPractice.evaluate((a) => a.closest("section")!.id);
    await inPractice.click();
    await expect(page).toHaveURL(/\/case-studies\/.+/);
    await expect(page.locator(`.case__services a[href="/services#${section}"]`)).toBeVisible();
  });
});

test.describe("SEO rules", () => {
  test.skip(({ isMobile }) => isMobile, "pure logic, run once");

  test("a case study's title names the client only when the whole title still fits", () => {
    expect(caseStudyTitle({ title: "A jewellery mobile app", client: "Salt & Glitz" })).toBe(
      "A jewellery mobile app: Salt & Glitz case study | Acceleret",
    );
    expect(caseStudyTitle({ title: "The whole campus in one app", client: "BML Munjal University" })).toBe(
      "The whole campus in one app | Case study | Acceleret",
    );
    expect(
      caseStudyTitle({ title: "Online exams that hold up when everyone starts at once", client: "BML Munjal University" }),
    ).toBe("Online exams that hold up when everyone starts at once | Acceleret");
  });

  test("case-study tags name services, whatever their capitals", () => {
    expect(servicesForTags(["Real estate", "crm "]).map((s) => s.id)).toEqual(["crm"]);
    expect(servicesForTags(["Jewellery", "Mobile app"]).map((s) => s.id)).toEqual(["portals"]);
    expect(servicesForTags(["Jewellery"])).toEqual([]);
    expect(servicesForTags(null)).toEqual([]);
  });
});

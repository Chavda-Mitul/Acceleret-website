import { readFileSync } from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";
import nodemailer from "nodemailer";
import { leadMessage, sesConfigured, sesTransport } from "../../src/lib/lead-email";
import { FAKE_SES_USER, INBOX, REJECT_MARKER, type FakeSesMail } from "../fake-ses";

const LEADS_FILE = path.join(process.cwd(), ".data", "leads.jsonl");

/** Header block of a raw message, with folded lines joined. */
function headers(raw: string) {
  return raw.split("\r\n\r\n")[0].replace(/\r\n[ \t]+/g, " ");
}

function inbox(): FakeSesMail[] {
  return readFileSync(INBOX, "utf8")
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line));
}

async function sendEnquiry(page: Page, v: { name: string; company: string; email: string; message: string }) {
  await page.goto("/contact");
  const form = page.locator("form.lead-form");
  await form.getByLabel("Name").fill(v.name);
  await form.getByLabel("Company").fill(v.company);
  await form.getByLabel("Phone").fill("+91 98765 43210");
  await form.getByLabel("Email").fill(v.email);
  await form.getByLabel("What does your team currently manage").fill(v.message);
  await page.waitForTimeout(2600); // the form ignores submissions faster than a person can type
  await form.getByRole("button", { name: "Send request" }).click();
}

test.describe("contact form email through SES", () => {
  test.skip(({ isMobile }) => isMobile, "server delivery, run once");

  test("emails the enquiry to support@ with Reply-To set to the enquirer", async ({ page }) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const email = `mail.test+${id}@example.com`;
    await sendEnquiry(page, {
      name: "Mail Test",
      company: `Mailcheck ${id}`,
      email,
      message: "Orders arrive on WhatsApp and get typed into Excel.",
    });
    await expect(page.getByRole("heading", { name: /Thanks, Mail\. We've got it\./ })).toBeVisible();

    // The thank-you appears only after SES accepted the message, so it is already in the inbox.
    const mail = inbox().find((m) => m.data.includes(id));
    expect(mail, "the fake SES received the enquiry").toBeTruthy();
    expect(mail!.user).toBe(FAKE_SES_USER);
    expect(mail!.from).toBe("website@acceleret.com");
    expect(mail!.to).toEqual(["support@acceleret.com"]);
    const head = headers(mail!.data);
    expect(head).toMatch(/^From: Acceleret website <website@acceleret\.com>$/m);
    expect(head).toMatch(/^To: support@acceleret\.com$/m);
    expect(head).toContain(`Reply-To: Mail Test <${email}>`);
    expect(head).toContain(`Subject: Walkthrough request: Mailcheck ${id} (Mail Test)`);
    expect(mail!.data).toContain("Phone:   +91 98765 43210");
    expect(mail!.data).toContain("Orders arrive on WhatsApp and get typed into Excel.");
  });

  test("keeps the enquiry in the leads file when SES refuses the email", async ({ page }) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    await sendEnquiry(page, {
      name: "Backup Test",
      company: `Backupcheck ${id}`,
      email: `backup.test+${id}@example.com`,
      message: `${REJECT_MARKER} Orders arrive on WhatsApp.`,
    });
    await expect(page.getByRole("heading", { name: /Thanks, Backup\. We've got it\./ })).toBeVisible();
    expect(inbox().some((m) => m.data.includes(id))).toBe(false);
    expect(readFileSync(LEADS_FILE, "utf8")).toContain(`Backupcheck ${id}`);
  });
});

test.describe("SES settings and message", () => {
  test.skip(({ isMobile }) => isMobile, "pure logic, run once");

  const lead = {
    name: "Asha Patel",
    company: "Patel Fabrics",
    phone: "+91 98765 43210",
    email: "asha@example.com",
    message: "Orders arrive on WhatsApp and get typed into Excel.",
    receivedAt: "2026-12-21T10:00:00.000Z",
  };

  test("sends only when both SMTP credentials are set", () => {
    expect(sesConfigured({})).toBe(false);
    expect(sesConfigured({ SES_SMTP_USER: "u" })).toBe(false);
    expect(sesConfigured({ SES_SMTP_USER: "u", SES_SMTP_PASS: "p" })).toBe(true);
  });

  test("defaults to SES in ap-south-1 over TLS, and never sends credentials in clear text off this machine", () => {
    expect(sesTransport({ SES_SMTP_USER: "u", SES_SMTP_PASS: "p" })).toMatchObject({
      host: "email-smtp.ap-south-1.amazonaws.com",
      port: 465,
      secure: true,
      auth: { user: "u", pass: "p" },
    });
    expect(sesTransport({ SES_SMTP_PORT: "587" })).toMatchObject({ secure: false, requireTLS: true });
    expect(sesTransport({ SES_SMTP_HOST: "127.0.0.1", SES_SMTP_PORT: "3225" })).toMatchObject({
      secure: false,
      requireTLS: false,
    });
  });

  test("an enquirer cannot add mail headers through the form", async () => {
    const transport = nodemailer.createTransport({ streamTransport: true, buffer: true, newline: "windows" });
    const evil = { ...lead, name: "Asha\r\nBcc: someone@evil.test", company: "Patel\nCc: other@evil.test" };
    const info = await transport.sendMail(leadMessage(evil, {}));
    const head = headers(info.message.toString());
    expect(head).not.toMatch(/^(Bcc|Cc):/im);
    expect(info.envelope.to).toEqual(["support@acceleret.com"]);
    expect(head).toMatch(/^Reply-To: .*<asha@example\.com>$/m);
  });
});

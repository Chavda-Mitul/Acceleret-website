import "server-only";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import nodemailer from "nodemailer";
import { site } from "@/content/site";
import { leadMessage, sesConfigured, sesTransport } from "@/lib/lead-email";

export type Lead = {
  name: string;
  company: string;
  phone: string;
  email: string;
  message: string;
};

type Stamped = Lead & { receivedAt: string; page: string };

/**
 * Delivers a walkthrough request (brief §4 Contact, §6 Form). Every channel
 * that is configured is tried; the request counts as delivered if at least
 * one succeeds.
 *
 * - SES_SMTP_USER/PASS    → email through Amazon SES to LEADS_TO_EMAIL (default
 *                           support@acceleret.com), Reply-To set to the enquirer
 * - LEADS_WEBHOOK_URL     → JSON POST, e.g. a Google Apps Script that appends to a
 *                           Sheet the founders can see, or an automation that also
 *                           sends the optional WhatsApp notification
 * - development, or LEADS_FILE=1 → appended to .data/leads.jsonl (production keeps
 *                           it on as the backup copy of every request)
 *
 * With nothing configured in production, delivery fails and the visitor is
 * shown the email and WhatsApp fallbacks instead of a false "thank you".
 */
export async function deliverLead(lead: Lead) {
  const record: Stamped = { ...lead, receivedAt: new Date().toISOString(), page: `${site.url}/contact` };
  const channels: Promise<string>[] = [];

  if (sesConfigured()) channels.push(sendEmail(record));
  if (process.env.LEADS_WEBHOOK_URL) channels.push(postWebhook(record));
  if (process.env.NODE_ENV !== "production" || process.env.LEADS_FILE === "1") channels.push(saveToFile(record));

  if (channels.length === 0) {
    throw new Error("No lead delivery channel is configured (set SES_SMTP_USER and SES_SMTP_PASS, or LEADS_WEBHOOK_URL).");
  }

  const results = await Promise.allSettled(channels);
  for (const r of results) {
    if (r.status === "rejected") console.error("[leads] channel failed:", r.reason);
  }
  if (!results.some((r) => r.status === "fulfilled")) throw new Error("Every lead delivery channel failed.");
}

async function sendEmail(lead: Stamped) {
  await nodemailer.createTransport(sesTransport()).sendMail(leadMessage(lead));
  return "email";
}

async function postWebhook(lead: Stamped) {
  const res = await fetch(process.env.LEADS_WEBHOOK_URL!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.LEADS_WEBHOOK_SECRET ? { "X-Leads-Secret": process.env.LEADS_WEBHOOK_SECRET } : {}),
    },
    body: JSON.stringify(lead),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`Webhook ${res.status}`);
  return "webhook";
}

async function saveToFile(lead: Stamped) {
  const dir = path.join(process.cwd(), ".data");
  await mkdir(dir, { recursive: true });
  await appendFile(path.join(dir, "leads.jsonl"), `${JSON.stringify(lead)}\n`, "utf8");
  return "file";
}

import type { SendMailOptions, SMTPTransportOptions } from "nodemailer";
import { site } from "@/content/site";

/** Server settings, normally process.env. */
type Env = Record<string, string | undefined>;

export type LeadEmail = {
  name: string;
  company: string;
  phone: string;
  email: string;
  message: string;
  receivedAt: string;
};

/** SES SMTP endpoint of the region where acceleret.com is verified; the newsletter sends from it too. */
const SES_HOST = "email-smtp.ap-south-1.amazonaws.com";
const LOOPBACK = new Set(["127.0.0.1", "::1", "localhost"]);

/** Email goes out only when the server has SES SMTP credentials (an IAM user's, never the root user's). */
export function sesConfigured(env: Env = process.env) {
  return Boolean(env.SES_SMTP_USER && env.SES_SMTP_PASS);
}

export function sesTransport(env: Env = process.env): SMTPTransportOptions {
  const host = env.SES_SMTP_HOST || SES_HOST;
  const port = Number(env.SES_SMTP_PORT || 465);
  const secure = port === 465;
  return {
    host,
    port,
    secure,
    // The credentials never cross a network unencrypted: on any other port, STARTTLS is mandatory
    // unless the server is on this machine (the end-to-end tests' fake SES).
    requireTLS: !secure && !LOOPBACK.has(host),
    auth: { user: env.SES_SMTP_USER, pass: env.SES_SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  };
}

export function leadMessage(lead: LeadEmail, env: Env = process.env): SendMailOptions {
  return {
    from: env.LEADS_FROM_EMAIL || "Acceleret website <website@acceleret.com>",
    to: env.LEADS_TO_EMAIL || site.contact.email,
    // Replying from the support inbox goes straight to the person who asked.
    replyTo: { name: lead.name, address: lead.email },
    subject: `Walkthrough request: ${lead.company} (${lead.name})`,
    text: [
      "New walkthrough request from acceleret.com",
      "",
      `Name:    ${lead.name}`,
      `Company: ${lead.company}`,
      `Phone:   ${lead.phone}`,
      `Email:   ${lead.email}`,
      "",
      "What the team manages on WhatsApp, Excel or by memory today:",
      lead.message,
      "",
      `Received: ${lead.receivedAt}`,
    ].join("\n"),
  };
}

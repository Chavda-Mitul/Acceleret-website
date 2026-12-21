/**
 * A stand-in for Amazon SES's SMTP endpoint, started once for the whole Playwright run
 * (playwright.config.ts → globalSetup). The site under test sends contact-form email here
 * instead of to AWS. Like SES, it refuses mail before AUTH. Every accepted message is
 * appended to INBOX as JSON; a message containing REJECT_MARKER is refused with 554, the
 * way SES refuses mail it will not send.
 */
import { appendFileSync, mkdirSync, writeFileSync } from "node:fs";
import { createServer, type Socket } from "node:net";
import path from "node:path";

export const FAKE_SES_PORT = Number(process.env.E2E_SMTP_PORT ?? 3225);
export const FAKE_SES_USER = "e2e-ses-user";
export const FAKE_SES_PASS = "e2e-ses-pass";
export const INBOX = path.join(process.cwd(), ".data", "e2e-ses-inbox.jsonl");
export const REJECT_MARKER = "[ses-reject]";

export type FakeSesMail = { user: string; from: string; to: string[]; data: string };

function session(socket: Socket) {
  let buffer = "";
  let mode: "command" | "data" | "auth-plain" | "auth-user" | "auth-pass" = "command";
  let user = "";
  let pendingUser = "";
  let from = "";
  let to: string[] = [];
  const reply = (...lines: string[]) => {
    socket.write(lines.map((l) => `${l}\r\n`).join(""));
  };
  const decode = (b64: string) => Buffer.from(b64, "base64").toString("utf8");
  const login = (name: string, pass: string) => {
    if (name === FAKE_SES_USER && pass === FAKE_SES_PASS) {
      user = name;
      reply("235 Authentication successful.");
    } else reply("535 Authentication Credentials Invalid");
    mode = "command";
  };

  function command(line: string): void {
    if (mode === "auth-plain") {
      const [, name = "", pass = ""] = decode(line).split("\0");
      return login(name, pass);
    }
    if (mode === "auth-user") {
      pendingUser = decode(line);
      mode = "auth-pass";
      return reply("334 UGFzc3dvcmQ6");
    }
    if (mode === "auth-pass") return login(pendingUser, decode(line));

    const verb = line.split(" ")[0].toUpperCase();
    if (verb === "EHLO") return reply("250-fake-ses", "250-8BITMIME", "250 AUTH PLAIN LOGIN");
    if (verb === "HELO" || verb === "NOOP") return reply("250 Ok");
    if (verb === "AUTH") {
      const [, mechanism = "", initial] = line.split(" ");
      if (mechanism.toUpperCase() === "PLAIN") {
        mode = "auth-plain";
        return initial ? command(initial) : reply("334 ");
      }
      if (mechanism.toUpperCase() === "LOGIN") {
        mode = "auth-user";
        return reply("334 VXNlcm5hbWU6");
      }
      return reply("504 Unrecognized authentication type");
    }
    if (verb === "MAIL") {
      if (!user) return reply("530 Authentication required");
      from = /<([^>]*)>/.exec(line)?.[1] ?? "";
      to = [];
      return reply("250 Ok");
    }
    if (verb === "RCPT") {
      to.push(/<([^>]*)>/.exec(line)?.[1] ?? "");
      return reply("250 Ok");
    }
    if (verb === "DATA") {
      mode = "data";
      return reply("354 End data with <CR><LF>.<CR><LF>");
    }
    if (verb === "RSET") {
      from = "";
      to = [];
      return reply("250 Ok");
    }
    if (verb === "QUIT") {
      reply("221 Bye");
      socket.end();
      return;
    }
    reply("502 Command not implemented");
  }

  function message(raw: string) {
    mode = "command";
    const data = raw.replace(/^\.\./gm, ".");
    if (data.includes(REJECT_MARKER)) return reply("554 Message rejected: test rejection");
    const mail: FakeSesMail = { user, from, to, data };
    appendFileSync(INBOX, `${JSON.stringify(mail)}\n`, "utf8");
    reply("250 Ok queued");
  }

  reply("220 fake-ses ESMTP");
  socket.on("data", (chunk) => {
    buffer += chunk.toString("utf8");
    for (;;) {
      if (mode === "data") {
        const end = buffer.indexOf("\r\n.\r\n");
        if (end < 0) return;
        const raw = buffer.slice(0, end);
        buffer = buffer.slice(end + 5);
        message(raw);
      } else {
        const end = buffer.indexOf("\r\n");
        if (end < 0) return;
        const line = buffer.slice(0, end);
        buffer = buffer.slice(end + 2);
        command(line);
      }
    }
  });
  socket.on("error", () => socket.destroy());
}

export default async function startFakeSes() {
  mkdirSync(path.dirname(INBOX), { recursive: true });
  writeFileSync(INBOX, "", "utf8");
  const sockets = new Set<Socket>();
  const server = createServer((socket) => {
    sockets.add(socket);
    socket.on("close", () => sockets.delete(socket));
    session(socket);
  });
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(FAKE_SES_PORT, "127.0.0.1", resolve);
  });
  return async () => {
    for (const s of sockets) s.destroy();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  };
}

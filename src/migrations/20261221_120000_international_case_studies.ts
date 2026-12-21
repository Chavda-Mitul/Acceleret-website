import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

/*
 * Content migration (no schema change), confirmed by the founders on 21 Dec 2026:
 *
 * 1. Adds four published case studies: The Travel Nexus, Masti Tours & Travels,
 *    an anonymous website recovery and Nitya Travels. They lead the list (order 1–4).
 *    A case study whose slug already exists is left alone, so editing one in /admin
 *    is never overwritten.
 * 2. Removes the three client quotes that credit "Innodify" (Salt & Glitz ×2,
 *    D Khushalbhai). The case studies themselves stay. Only a quote that still
 *    mentions Innodify is cleared.
 *
 * The first deployment imported the original case studies once (seed-work.ts);
 * later deployments only run migrations, which is why content arrives this way.
 * Each new case study gets a designed cover from ./covers/<slug>.jpg (1600 × 900,
 * drawn in the site's style), uploaded to Media like the original covers.
 */

const coversDir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'covers')

type Study = {
  slug: string
  title: string
  client: string
  result: string
  order: number
  tags: string[]
  summary: { problem: string; built: string; changed: string }
  situation: string
  whatWeBuilt: string
  features: string[]
  outcomes: { value?: string; label: string }[]
  /** Alt text for ./covers/<slug>.jpg */
  coverAlt: string
}

const studies: Study[] = [
  {
    slug: 'travel-nexus-portal',
    client: 'The Travel Nexus',
    title: 'One portal for a community of 1,200+ travel businesses',
    result: 'Members sign in, register and pay on their phones, and 1,286 member records moved over with zero duplicates.',
    order: 1,
    tags: ['Travel', 'Portal'],
    coverAlt: 'Spreadsheet and chat scraps turning into one line that ends at a phone showing a Register button',
    summary: {
      problem: 'Members, payments and event tables lived in spreadsheets, screenshots and chats.',
      built: 'A mobile-first member portal and a rebuilt admin desk.',
      changed: 'Their cricket cup sold every table, tracked live on the admin screen.',
    },
    situation:
      "The Travel Nexus is a community of 1,200+ travel agents, DMCs and suppliers that meets every year, from Goa to Udaipur to Jaipur. It had outgrown its tools. The member list was a spreadsheet with several 'final' versions, payments were confirmed by screenshot in a chat, members' phone numbers were visible to everyone, and nobody could say how many event tables were left.",
    whatWeBuilt:
      'A portal built for the phone in every member’s pocket, and an admin desk for the team who run the community. Members sign in with a one-time code instead of a password, register for events and pay in the app, and find each other without phone numbers on show. Admins approve members in one click, see live figures, and share links that switch themselves off. Uploads are virus-scanned, admin sign-in uses two-factor authentication, and every view of an ID document is logged. Before the switch, every member record went through preview, validation and commit.',
    features: [
      'Phone sign-in with a one-time code, no passwords',
      'Event registration and payment in the app',
      'A member directory with no phone numbers on show',
      'One-click approvals, links that expire, and every ID-document view logged',
      '2,000+ automated tests, 490+ of them against a real database',
    ],
    outcomes: [
      { value: '1,286', label: 'Member records moved: 1,249 matched, 31 added, 6 held for a person to check' },
      { value: '0', label: 'Duplicates created' },
      { value: '25/25', label: 'Tables sold for their cricket cup, TNC 2.0, with 200+ registrations' },
      { value: '₹1.77L', label: 'Largest single payment, through a reviewed, audited flow' },
    ],
  },
  {
    slug: 'masti-tours-crm',
    client: 'Masti Tours & Travels, Surat',
    title: 'One CRM for a whole travel agency',
    result: 'Five selling desks, Accounts and the field team on one system, built so every lost sale is counted by reason.',
    order: 2,
    tags: ['Travel', 'CRM', 'Automation', 'AI'],
    coverAlt: 'Seven desks, from Visa to the field team, joined to one client record',
    summary: {
      problem: 'Quotes, follow-ups and lost sales lived in WhatsApp screenshots, Excel and memory.',
      built: 'One CRM for Visa, Holidays, Hotels, Insurance, Tickets, Accounts and the field team.',
      changed: 'Going live in January 2027 on Masti’s own server, with Masti owning the code.',
    },
    situation:
      'Masti Tours & Travels sells visas for 75+ countries, holidays, hotels, travel insurance and air tickets. Like most agencies, it ran on WhatsApp, Excel and memory. Quotes were portal screenshots with a price typed underneath, follow-ups lived in sheets, and staff shared portal passwords that left with anyone who quit. When a sale was lost, someone wrote a note in their own words, so nobody could count what was lost or why.',
    whatWeBuilt:
      'We learned how each desk really works, then built one system for all of them. Visa, Holidays, Hotels, Insurance with claims, Tickets, Accounts and the field runner’s phone share one client record and one enquiry list. Every outcome and reason comes from a list the owner can edit, so reports show lost business by reason, stage, department and source. Each case moves through clear steps, documents are checked against each country’s list, follow-ups escalate on their own, and clients get WhatsApp updates from approved templates as their case moves. We delivered in stages, with a working demo at each one.',
    features: [
      'Staff open supplier portals with “Log in for me” and never see a password',
      'Invoices come from the quote, and every edit keeps the version before',
      'Pickups and passport handovers proven with OTP, photo and GPS',
      'AI reads flight fares from a screenshot and drafts visa covering letters, for staff to confirm',
      'A 95-page help book built into the app',
    ],
    outcomes: [
      { value: '79', label: 'Design decisions written down so far' },
      { value: '3,400+', label: 'Automated tests on the money and rule logic' },
      { value: 'Jan 2027', label: 'Go-live, on Masti’s own server, with Masti owning the code' },
    ],
  },
  {
    slug: 'website-recovery-and-hardening',
    client: 'A trademark and legal-services firm in India (name withheld)',
    title: 'Recovering and securing a hacked website',
    result: 'Back online in a day after 31 days down, a hidden intruder removed, and five protections added.',
    order: 3,
    tags: ['Legal services', 'Security'],
    coverAlt: 'A server log of the outage and clean-up above five shields for the protections added',
    summary: {
      problem: 'The website had shown a database error for 31 days, and nobody knew why.',
      built: 'An evidence-led repair, removal of a hidden intruder, and five layers of protection.',
      changed: 'Back online in one day, and back the same day after a later bot attack.',
    },
    situation:
      "The firm runs a trademark-registration practice. Its website takes online bookings, and an admin panel on the same small server is where the team works every day. When they came to us, every visitor had seen 'Error establishing a database connection' for 31 days. The server had not been maintained for years, and nobody had noticed anything else wrong with it.",
    whatWeBuilt:
      'We read the server’s own logs instead of guessing: memory had run out, the database had shut down mid-write, and one settings table was corrupted, as it had been three times before. We backed everything up, repaired the table and checked the site from outside, as a visitor would. Tracing the memory problem, we found an intruder with full control of the server, running a hidden cryptocurrency miner and a loader that left no file behind, and removed both with the client’s go-ahead. When a password-guessing flood knocked the site over weeks later, we restored it the same day and closed the gaps the bots had used.',
    features: [
      'Diagnosis from the server’s own logs, each theory tested before any change',
      'A backup before every repair and configuration change',
      'A hidden miner and loader found and removed, with the client’s go-ahead',
      'Firewall with a login-failure blocker, and the database closed to the internet',
      'Every fix verified from outside, the way a visitor or attacker would see it',
    ],
    outcomes: [
      { value: '1 day', label: 'To diagnose, repair and clean, after 31 days offline' },
      { value: '8,057', label: 'Of 8,060 website settings recovered' },
      { value: '2', label: 'Hidden intruder programs removed' },
      { value: '5', label: 'Protections added after the second attack' },
    ],
  },
  {
    slug: 'nitya-travels-fleet',
    client: 'Nitya Travels',
    title: 'A fleet platform and apps for a cab operator',
    result: 'An office dashboard, a customer app and a driver app with live GPS, from booking to GST invoice.',
    order: 4,
    tags: ['Travel', 'Fleet', 'Mobile app', 'Web app'],
    coverAlt: 'A route from booking through driver, live trip and duty slip to the GST invoice',
    summary: {
      problem: 'A cab operator serving individual and corporate customers needed one system for bookings, drivers and billing.',
      built: 'A web dashboard plus customer and driver apps on iOS and Android.',
      changed: 'Every trip runs from booking to live tracking to GST invoice in one flow.',
    },
    situation:
      'Nitya Travels runs cabs for individual and corporate customers: spot bookings, on-call cars and monthly contracts. Each trip has to be booked, given a driver, tracked, closed with a duty slip and billed, and corporate clients come with their own cost centres and agreements.',
    whatWeBuilt:
      'Three pieces, all branded as Nitya Travels: a web dashboard for the office, a customer app for booking and tracking trips, and a driver app that shares live GPS. A trip runs as one flow: booking, assigning a driver, the live trip, the duty slip and the GST invoice. The dashboard has 15 modules, from live driver tracking with saved routes to vendor payouts and revenue analytics, and the platform was built to serve several companies from day one, each with its own data and branding.',
    features: [
      'Spot, on-call and monthly bookings',
      'Live driver tracking with saved routes',
      'GST invoices, proforma invoices and vendor payouts',
      'Corporate clients, cost centres and agreements',
      'Revenue, vehicle and vendor analytics',
    ],
    outcomes: [
      { value: '3', label: 'Apps: office dashboard, customer app and driver app' },
      { value: '15', label: 'Dashboard modules' },
      { label: 'One flow from booking to GST invoice' },
    ],
  },
]

/** Case studies whose client quote credited "Innodify". */
const innodifyQuoteSlugs = ['salt-and-glitz-app', 'salt-and-glitz-website', 'dkhushalbhai-jewellers']

/* The CLI has no Next.js cache to expire, so the collection's revalidate hooks are skipped. */
const context = { disableRevalidate: true }

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  for (const s of studies) {
    const existing = await payload.find({
      collection: 'case-studies',
      where: { slug: { equals: s.slug } },
      limit: 1,
      draft: true,
      req,
    })
    if (existing.docs.length) {
      payload.logger.info(`Case study ${s.slug} already exists; left unchanged.`)
      continue
    }
    const data = await readFile(path.join(coversDir, `${s.slug}.jpg`))
    const cover = await payload.create({
      collection: 'media',
      context,
      req,
      data: { alt: s.coverAlt },
      file: { data, mimetype: 'image/jpeg', name: `${s.slug}.jpg`, size: data.length },
    })
    await payload.create({
      collection: 'case-studies',
      context,
      req,
      data: {
        title: s.title,
        coverImage: cover.id,
        slug: s.slug,
        client: s.client,
        result: s.result,
        summary: s.summary,
        situation: s.situation,
        whatWeBuilt: s.whatWeBuilt,
        features: s.features.map((text) => ({ text })),
        outcomes: s.outcomes,
        order: s.order,
        tags: s.tags,
        _status: 'published',
      },
    })
    payload.logger.info(`Created case study ${s.slug}.`)
  }

  const quoted = await payload.find({
    collection: 'case-studies',
    where: { slug: { in: innodifyQuoteSlugs } },
    limit: innodifyQuoteSlugs.length,
    pagination: false,
    req,
  })
  for (const doc of quoted.docs) {
    if (!doc.quote?.text?.includes('Innodify')) continue
    await payload.update({
      collection: 'case-studies',
      id: doc.id,
      context,
      req,
      data: { quote: { text: null, name: null, role: null } },
    })
    payload.logger.info(`Removed the Innodify quote from ${doc.slug}.`)
  }
}

/*
 * Removes the four case studies and their covers again. The Innodify quotes are
 * not restored: the founders decided to stop publishing them.
 */
export async function down({ payload, req }: MigrateDownArgs): Promise<void> {
  const where = { slug: { in: studies.map((s) => s.slug) } }
  const found = await payload.find({ collection: 'case-studies', where, depth: 0, pagination: false, draft: true, req })
  const covers = found.docs
    .map((d) => d.coverImage)
    .filter((id): id is number => typeof id === 'number')
  await payload.delete({ collection: 'case-studies', where, context, req })
  if (covers.length) await payload.delete({ collection: 'media', where: { id: { in: covers } }, context, req })
}

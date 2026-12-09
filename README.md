# Martyrs' of Uganda Catholic Church website

A responsive Catholic parish website built with Next.js, React, Tailwind CSS and Payload CMS. The Next.js + Payload project is the application base; the Vite and standalone HTML exports were used as design and content references rather than merged as separate runtimes.

## Included public pages

- Home page with welcome section, CMS-managed liturgy preview, parish pathways, events and visit call-to-action
- About the parish
- Mass and liturgies
- Ministries
- The seven sacraments
- Prayer corner with traditional Catholic prayers
- Catholic calendar
- Events and event photo/video galleries
- Giving / donation-intention form
- Plan a visit / contact information

## Content management

The Payload admin interface is available at `/admin`. The CMS includes collections for parish pages, events, liturgies, Catholic calendar entries, media, tags, folders, administrators and donation-intention records. Public pages read published content from Payload. Parish administrators should add and publish the real Mass schedule, event listings, calendar entries, approved parish history, photos and announcements before launch.

## Important items to confirm before publishing

The project deliberately does not invent the parish's street address, phone number, email address, office hours, Mass times, clergy names or historical dates. Add the parish's verified details in the relevant page content and contact section. The donation form is an intention-recording workflow; it does **not** charge a card or send a payment. Confirm the GHS currency setting and configure the parish's approved payment instructions before accepting donation intentions.

## Development

The project uses pnpm. Install dependencies with `pnpm install` (this creates a fresh lockfile for the added Supabase Auth packages), then run `pnpm dev`. The package currently specifies Node.js `^24.22.3 || >=26.13.1` in `package.json`; use a compatible Node.js version for local development and deployment. Build with `pnpm build`.

Deployment also requires the environment and Payload/CMS services configured for the hosting environment. Do not commit secrets or private credentials to the repository. Check the hosting and CMS configuration before deploying the admin dashboard or donation form.

## Staff accounts and permissions

The CMS uses individual staff logins. Open `/admin` and sign in with a staff account. A Super Admin can create accounts in the **Administrators** collection and assign one of these roles:

- **Super Admin** — full CMS access, including creating staff accounts and changing permissions.
- **Events Editor** — creates and edits event titles, descriptions, dates, categories, locations and event-specific social links; can also manage event galleries.
- **Gallery Editor** — uploads photos and videos, organises media, and edits event gallery items and captions. This role cannot change event dates, locations or social links.

For each event, the Events collection includes its own gallery and an **Event social media links** area. Add the official Facebook, Instagram, YouTube, TikTok, X, WhatsApp or other URL for that particular event. Valid links are displayed on that event's public gallery page.

The first account created during the initial Payload setup must be assigned **Super Admin** and designated **Website Owner**. This is the first privileged account and is created before the Parish Priest account. Once signed in, the Website Owner creates a second individual account for the Parish Priest, assigns **Super Admin**, and designates it **Parish Priest**. Both accounts have full access, must use separate email addresses and passwords, and the database enforces one account per designation (one Website Owner and one Parish Priest). Either Super Admin can then create individual Events Editor and Gallery Editor accounts. Never share one administrator password among multiple volunteers.

## Full-stack architecture and persistent data

This is a server-rendered Next.js application with Payload CMS on the server; it is not a browser-only/static app. PostgreSQL is the persistent application database. The Payload Postgres adapter is configured using `DATABASE_URL`. Admin authentication is handled by Payload's authentication system; passwords are stored as secure password hashes, not readable plaintext. Admin records, published content, event details, calendar observances, message inbox records, notification records and subscriber preferences are persisted in PostgreSQL.

### Database setup

1. Create a managed PostgreSQL database (for example Neon, Supabase PostgreSQL, or Railway PostgreSQL).
2. Copy `.env.example` to `.env` and set `DATABASE_URL`, `PAYLOAD_SECRET` and `NEXT_PUBLIC_SERVER_URL`.
3. Run `pnpm install` to install dependencies and generate the project lockfile.
4. Generate the initial schema migration with `pnpm db:migrate:create`, then apply it with `pnpm db:migrate`. For local development, follow the Payload migration workflow for your selected environment.
5. Run `pnpm payload generate:types` and `pnpm dev`.
5. Open `/admin` and create the initial administrator account using the Payload first-user setup. Assign **Super Admin** and designate this first account **Website Owner**. Use the Website Owner's own email address and a unique strong password.\n6. After signing in, use the Administrators collection to create the Parish Priest's separate account. Assign **Super Admin** and designate **Parish Priest**. Then create individual Events Editor and Gallery Editor accounts as needed.

Do not commit `.env` or database credentials. Use a managed PostgreSQL database for deployment; do not rely on a local SQLite file or ephemeral server filesystem.

### Communication, inbox and reminders

## Public parish member accounts

The public `/account` page supports member registration and sign-in using **email and password only**. Supabase Auth manages public member authentication, including email confirmation during registration and password recovery by email. Configure these features using **MEMBER-AUTH-SETUP.md**.

The existing Payload CMS administrator authentication remains separate. A public member account does not create an administrator account or grant access to `/admin`.

Before launch, test registration, email confirmation, sign-in, password recovery and sign-out on the deployed domain.

# Aidea Foundation — website

The public website for **Aidea Foundation**, a San Diego 501(c)(3) public charity
(EIN 99-2695282) working on STEAM education — with a stated focus on learners with
diverse needs and on cultural heritage through arts and technology.

The site is being handed to students to run. If you are picking this up: read the
**Known problems** section before you change anything, because two of them are the
kind that matter on a real charity's website.

## What this actually is

**A one-page static website.** That is worth stating plainly, because the repository
looks like much more than that and the extra machinery is misleading.

`client/src/App.tsx` renders exactly one component, `<Home />`. There is no router.
`client/src/pages/` contains `about.tsx`, `contact.tsx`, `news.tsx` and `programs.tsx`,
but **none of them are reachable** — the real page is assembled in `pages/home.tsx` out
of anchored sections (`#home`, `#about`, `#programs`, `#contact`) that the navbar scrolls
to.

The project also carries an Express server, Drizzle ORM, a Postgres schema, Passport and
express-session. **All of it is dead.** It came from the Replit template and was never
wired up:

- the client makes **zero** API calls — nothing fetches anything
- `db/schema.ts` defines a `users` table that nothing imports or queries
- `server/routes.ts` has one endpoint, `POST /api/contact`, which no client code calls

You do not need a database. You do not need environment variables. You do not need a
server to put this on the internet — `npm run build` produces a folder of static files.

## Running it

```bash
npm install          # first time only
npm run dev          # dev server on http://localhost:5000
npm run build        # production build → dist/public/
npm run check        # TypeScript
```

`npm run build` also bundles the unused Express server to `dist/index.js`. Ignore that
file; `dist/public/` is the website.

Verified building cleanly on Node 22.

**CI runs on every pull request** (`.github/workflows/ci.yml`): `npm ci`, then
`npm run check`, then the same `npx vite build` Netlify runs. A red check means the
deploy would fail too, so fix it before merging rather than after.

## Where things are

| Path | What |
|---|---|
| `client/src/pages/home.tsx` | **the whole page** — section order, program list, impact numbers, contact details |
| `client/src/components/sections/` | `hero`, `mission`, `program-card`, `contact-form` |
| `client/src/components/layout/` | `navbar`, `footer` |
| `client/src/components/ui/` | shadcn/ui primitives — generated, don't hand-edit |
| `client/index.html` | page shell |
| `theme.json`, `tailwind.config.ts` | colours and typography |
| `attached_assets/`, `client/public/images/` | logo and hero image |

Stack: React 18, Vite, Tailwind, shadcn/ui, framer-motion. TypeScript throughout.
Path aliases: `@/` → `client/src/`, `@db` → `db/`.

## Known problems

**1. Impact figures: only use numbers the foundation supplies.** (Resolved Dec 2026.)
The Replit-era figures (*1000+ / 15+ / 50+*) were invented by an AI tool and have been
removed. The figures now in `pages/home.tsx` (*5,000+ students reached, 10+ programs, 40+
community partners*, through events the foundation sponsored such as art shows) were
supplied by the foundation in December 2026. Change them only with figures the
foundation provides. **A 501(c)(3) must not publish impact claims that aren't true.**

**2. The contact form is wired to Netlify Forms.** (Resolved Dec 2026.)
It used to show *"Message sent!"* and silently discard the message. It now POSTs to
Netlify Forms and shows the success toast **only** when the request succeeds; on failure
it tells the visitor to email `connect@aideafoundation.org` directly.

This works because of a **hidden static copy of the form in `client/index.html`**.
Netlify scans the built HTML at deploy time and cannot see a React-rendered form, so that
copy is what registers the form. **If you change field names in `contact-form.tsx`,
change them in the hidden form too — otherwise submissions stop arriving, with no error
anywhere.**

**3. SEO.** (Resolved Dec 2026.) `client/index.html` has the title, meta description,
keywords, canonical URL, social-share (Open Graph / Twitter) tags and JSON-LD structured
data describing the Foundation as a 501(c)(3). `client/public/robots.txt` and
`sitemap.xml` list the pages. All of them use `https://aideafoundation.org` (no `www`);
if Netlify's primary domain ends up being `www`, change them together. A new route needs
a line in `sitemap.xml` and a `usePageMeta` call (see `pages/donate.tsx`). The structured
data must stay factual: same rule as the impact figures.

**4. Program images are hotlinked to Unsplash** at full resolution — slow, and they break
if those URLs change. Worth downloading into `client/public/images/`.

**5. Dependencies are from January 2025** and `npm audit` reports 33 advisories. Nothing
is exposed — there's no server and no user input reaching a backend — but a dependency
refresh is a reasonable piece of work.

## The domain and deployment

`aideafoundation.org` is registered, with nameservers at GoDaddy
(`ns61`/`ns62.domaincontrol.com`). Checked December 2026:

- the **apex has no A record**, which is why nothing loads there
- **`www` still points at Replit** (`34.111.179.208`), which answers *"This app isn't
  live yet"* — the old deployment is gone but the DNS was never changed
- the domain carries **live Google Workspace email** (MX to `aspmx.l.google.com`, plus
  an SPF record). `connect@aideafoundation.org` is a real mailbox.

**That last point is the important one. Never touch the MX or TXT records.** Breaking
them takes down the foundation's email, and it is not obvious from the website side that
anything is wrong. It is also why the domain should stay on GoDaddy's nameservers —
moving it to Cloudflare would mean recreating the mail records by hand.

The site is hosted on **Netlify**, deployed from this repo on every push to `main`,
with deploy previews on pull requests. `netlify.toml` carries the build settings, so
there is nothing to configure in Netlify's UI — and if the UI and the toml ever
disagree, the toml wins.

**This repository is public on purpose, and making it private will break deploys.**
Netlify's free tier refuses to build *organization-owned private* repositories; it fails
before cloning, with the message `Unsupported repository type`. The repo holds no
secrets — there is no backend, no `.env`, and the only environment reference in the
source is `DATABASE_URL` in the unused `db/index.ts`. Keeping it public also means
branch protection and required reviews are available at no cost, which they are not on
a private repo under a free plan.

The DNS side, at GoDaddy, is:

| Type | Host | Value |
|---|---|---|
| A | `@` | `75.2.60.5` |
| CNAME | `www` | `aidea-foundation.netlify.app` |

and delete the old `www` A record pointing at `34.111.179.208`. Nothing else in the zone
changes.

## House rules

- **Don't invent facts about the foundation** — numbers, partners, testimonials,
  programs that don't exist. This is a real charity and the website is a public claim.
  If you need a number and don't have one, ask rather than filling it in.
- Don't hand-edit `client/src/components/ui/` — those are generated shadcn components.
- Don't commit `node_modules/` or `dist/` (both already ignored).
- The real contact details are `connect@aideafoundation.org`, 858-833-2993, and
  5965 Village Way STE 204, San Diego CA 92130. They appear in several places.
- Deleting the unused server, `db/` and the Drizzle and Passport dependencies would make
  this repo much easier to understand. It is safe to do and is a good early task.

## History

Built on Replit in late 2024 / early 2025, exported December 2026. The commit history is
Replit Agent's own messages ("Agent query: ..."), which is why it reads oddly. The
`replit-agent` branch is a duplicate of `main`'s history under different SHAs and can be
deleted.

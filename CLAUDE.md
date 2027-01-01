# Aidea Foundation — website

The public website for **Aidea Foundation**, a San Diego 501(c)(3) public charity
(EIN 99-2695282) working on STEAM education — with a stated focus on learners with
diverse needs and on cultural heritage through arts and technology.

The site is being handed to students to run. If you are picking this up: read the
**Known problems** section before you change anything, because two of them are the
kind that matter on a real charity's website.

## What this actually is

**A small multi-page static website.** `client/src/App.tsx` routes (wouter) to
`/` (home: hero, figures, mission), `/about`, `/our-work`, `/events` (with the current
event, `/events/neurodivergent-art-show`), `/submit`, `/contact` and `/donate`, one file each in
`client/src/pages/`. The old `/art-show` address redirects to the art show event. **A new route
needs three things:** a `<Route>` in `App.tsx`, a redirect in `netlify.toml` (or a refresh
on that page 404s), and a line in `client/public/sitemap.xml`. Old `/#about`,
`/#programs` and `/#contact` links are forwarded by `pages/home.tsx`.

Student artwork lives in `client/src/content/student-work.ts`. **The list is empty
for now:** the Foundation took the artwork photos down in December 2026 over
permission/copyright, and the art show event's gallery hides itself while
it is empty. Only add a piece once the Foundation has permission to publish it. Every
placard reads "Student artwork": the Foundation asked for no names, ages or titles.

The mailing-list signup (`pages/stay-in-the-loop.tsx`, route `/stay-in-the-loop`) is a
Netlify form named `stay-in-the-loop` (fields `name`, `email`), registered by a hidden copy
in `client/index.html` like the contact form below. Signups are listed under Forms in
Netlify and can be downloaded as CSV; the Foundation emails the list about weekly or for
major news from its own mailbox, recipients in BCC. Signup alerts go to whichever address
is set in that form's Netlify email notification; no address is in code.

There is no backend. The Express server, Drizzle ORM, Postgres schema and Passport login
code that came with the Replit template were never wired up and have been deleted. You do
not need a database, environment variables or a server to put this on the internet:
`npm run build` produces a folder of static files.

## Running it

```bash
npm install          # first time only
npm run dev          # dev server on http://localhost:5000
npm run build        # production build → dist/public/
npm run preview      # serve the production build locally
npm run check        # TypeScript
```

Verified building cleanly on Node 22.

**CI runs on every pull request** (`.github/workflows/ci.yml`): `npm ci`, then
`npm run check`, then the same `npm run build` Netlify runs. A red check means the
deploy would fail too, so fix it before merging rather than after.

## Where things are

| Path | What |
|---|---|
| `client/src/pages/` | one file per page |
| `client/src/content/` | student artwork list; figures and contact details shared by several pages |
| `client/src/components/sections/` | `hero`, `artwork-frame`, `program-card`, `donate-band`, `contact-form` |
| `client/src/components/layout/` | `navbar`, `footer` |
| `client/src/components/ui/` | shadcn/ui primitives — generated, don't hand-edit |
| `client/index.html` | page shell |
| `theme.json`, `tailwind.config.ts` | colours and typography |
| `attached_assets/`, `client/public/images/` | logo and hero image |

Stack: React 18, Vite, Tailwind, shadcn/ui, framer-motion. TypeScript throughout.
Path alias: `@/` → `client/src/`.

## Known problems

**1. Impact figures: only use numbers the foundation supplies.** (Resolved Dec 2026.)
The Replit-era figures (*1000+ / 15+ / 50+*) were invented by an AI tool and have been
removed. The figures now in `content/site.tsx` (*5,000+ students reached, 10+ programs, 40+
community partners*, through events the foundation sponsored such as art shows) were
supplied by the foundation in December 2026. Change them only with figures the
foundation provides. **A 501(c)(3) must not publish impact claims that aren't true.**

**2. The contact form is wired to Netlify Forms.** (Resolved Dec 2026.)
It used to show *"Message sent!"* and silently discard the message. It now POSTs to
Netlify Forms and shows the success toast **only** when the request succeeds; on failure
it tells the visitor to email `nexus@aideafoundation.org` directly.

This works because of a **hidden static copy of the form in `client/index.html`**.
Netlify scans the built HTML at deploy time and cannot see a React-rendered form, so that
copy is what registers the form. **If you change field names in `contact-form.tsx`,
change them in the hidden form too — otherwise submissions stop arriving, with no error
anywhere.**

The artwork submission page (`pages/submit.tsx`, route `/submit`) works the same way,
through a second hidden form named `artwork` in `client/index.html`. It uploads a photo,
so that copy has `enctype="multipart/form-data"` and a file input named `photo`, and the
page POSTs `FormData` without setting a `Content-Type`. Photos are shrunk in the browser
first because Netlify rejects a submission over 8 MB. The parent picks how the piece is handed
in (`delivery`: `online`, `mail` or `dropoff`); only `online` requires the photo. No mailing
address or drop-off location is on the page: the Foundation emails those details. The
parent's first and last name are collected, and the child's first and last name
(`childFirstName`, `childLastName`) for the card shown with the artwork, unless the parent
ticks `anonymous` (sent as yes/no; the names are then sent empty and the card says
"Student artwork"). Submissions are for one event only (the `EVENT` constant in `submit.tsx`, sent as
`event`). An optional `diverseNeeds` checkbox
(sent as yes/no) lets the Foundation sort entries for events just for neurodivergent
students (autism, ADHD, Down syndrome, learning differences; not the word "developmental"); it is private and
never shown on the site. Submissions, with the photo, appear
under Forms in the Netlify dashboard. To have them emailed, add an email notification for
`artwork` under **Forms > Submission notifications**; the address must belong to a Netlify
team member or confirm Netlify's confirmation email. The parent's `email` field becomes the
Reply-To, so replying to a notification reaches the family.

**3. SEO.** (Resolved Dec 2026.) `client/index.html` has the title, meta description,
keywords, canonical URL, social-share (Open Graph / Twitter) tags and JSON-LD structured
data describing the Foundation as a 501(c)(3). `client/public/robots.txt` and
`sitemap.xml` list the pages. All of them use `https://aideafoundation.org` (no `www`);
if Netlify's primary domain ends up being `www`, change them together. A new route needs
a line in `sitemap.xml` and a `usePageMeta` call (see `pages/donate.tsx`). The structured
data must stay factual: same rule as the impact figures.

**4. Program images are hotlinked to Unsplash** at full resolution — slow, and they break
if those URLs change. Worth downloading into `client/public/images/`.

**5. Dependencies are from January 2025** and `npm audit` reports about 20 advisories. Nothing
is exposed — there's no server and no user input reaching a backend — but a dependency
refresh is a reasonable piece of work.

## The domain and deployment

`aideafoundation.org` is registered, with nameservers at GoDaddy
(`ns61`/`ns62.domaincontrol.com`). Checked December 2026:

- the **apex has no A record**, which is why nothing loads there
- **`www` still points at Replit** (`34.111.179.208`), which answers *"This app isn't
  live yet"* — the old deployment is gone but the DNS was never changed
- the domain carries **live Google Workspace email** (MX to `aspmx.l.google.com`, plus
  an SPF record). `connect@aideafoundation.org` was the public address until Jan 2027; the site now uses `nexus@aideafoundation.org` everywhere.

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
secrets — there is no backend, no `.env`, and no environment variables in the source. Keeping it public also means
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
- The real contact details are `nexus@aideafoundation.org`, 858-833-2993, and
  5965 Village Way STE 204, San Diego CA 92130. They appear in several places.

## History

Built on Replit in late 2024 / early 2025, exported December 2026. The commit history is
Replit Agent's own messages ("Agent query: ..."), which is why it reads oddly. The
`replit-agent` branch is a duplicate of `main`'s history under different SHAs and can be
deleted.

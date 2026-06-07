# jsd-website

The website for **JasonSimDistrict** — a future-ready real estate growth district for Singapore RES recruitment, under Huttons Asia.

→ Live at https://jasonsimdistrict.sg

## What this is

Brand-new Astro site for Jason Sim's recruitment brand JSD. Single static build, deployed to Cloudflare Pages via GitHub Actions on push to `main`.

- **Stack**: Astro 6 · TypeScript strict · plain global CSS (no Tailwind, no UI library)
- **Fonts**: Syncopate (display, H1/H2) + Sen Bold (H3) + Sen (body) via Google Fonts
- **Palette**: deep navy + mid-blue + electric cyan accent
- **Hosting**: Cloudflare Pages
- **Form delivery**: Resend API via Cloudflare Pages Function at `/api/contact`

For all design rationale, brand tokens, copy rules, and the brand guide, see **[DESIGN.md](./DESIGN.md)**.

---

## Local development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build to ./dist
npm run preview    # preview the prod build locally
```

Node 22+ required.

## Project structure

```
jsd-website/
├── DESIGN.md                 ← brand guide & design system source of truth
├── src/
│   ├── pages/
│   │   ├── index.astro       ← Home
│   │   ├── about.astro       ← About Jason
│   │   ├── why-join.astro    ← Why Join JSD (densest page)
│   │   └── contact.astro     ← Contact form + WhatsApp
│   ├── layouts/Base.astro    ← HTML shell + SEO meta + Schema.org + scroll-reveal JS
│   ├── components/           ← Nav, Footer, Logo, Hero, AgentCategories,
│   │                            PathwayCards, EcosystemGrid, AIDemo,
│   │                            Credentials, CTABand, FAQ
│   ├── styles/global.css     ← Design tokens, base styles, motion utilities
│   └── assets/jason-sim.png  ← Headshot (optimised by Astro at build time)
├── public/
│   ├── favicon.svg
│   ├── og-default.svg        ← Open Graph share image
│   ├── llms.txt              ← For AI search engines
│   └── robots.txt            ← AI crawlers explicitly allowed
├── functions/api/contact.ts  ← Cloudflare Pages Function (form handler)
├── .github/workflows/deploy.yml  ← CI/CD: build + deploy on push
├── astro.config.mjs
└── package.json
```

---

## Contact form setup (Resend)

The contact form sends submissions via the Resend API. Before going live:

1. **Sign up at Resend** — https://resend.com (free tier: 100 emails/day).
2. **Verify the sender domain** — once `jasonsimdistrict.sg` is live in Cloudflare, add the SPF + DKIM DNS records Resend provides. For early testing, use Resend's sandbox sender `onboarding@resend.dev`.
3. **Get an API key** — from Resend dashboard → API Keys.
4. **Set environment variables in Cloudflare Pages**:
   - Go to Cloudflare dashboard → Pages → `jsd-website` → **Settings** → **Environment variables**
   - Add (Production):
     - `RESEND_API_KEY` — `re_xxxxxxxxxxxx`
     - `CONTACT_TO` — `jasonsimtt@gmail.com`
     - `CONTACT_FROM` — `JSD <onboarding@resend.dev>` (testing) or `JSD <hello@jasonsimdistrict.sg>` (after domain verification)
5. **Redeploy** — env vars are picked up on next deploy.

If env vars aren't set, the form returns a graceful error pointing users to WhatsApp + email directly.

---

## Deployment

CI/CD via GitHub Actions. Every push to `main` triggers a build + deploy to Cloudflare Pages.

### Required GitHub secrets

In repo Settings → Secrets and variables → Actions:

- `CLOUDFLARE_API_TOKEN` — create at Cloudflare → My Profile → API Tokens → use "Edit Cloudflare Workers" template
- `CLOUDFLARE_ACCOUNT_ID` — find in Cloudflare dashboard right sidebar

### Manual deploy

```bash
npm run build
npx wrangler pages deploy dist --project-name=jsd-website
```

---

## Domain setup (.sg)

⚠️ **Cloudflare Registrar does NOT support `.sg` domains.** Register `jasonsimdistrict.sg` at an SGNIC-accredited registrar (Vodien, Exabytes, Webvisions, etc.). After registering:

1. Add `jasonsimdistrict.sg` as a free zone in Cloudflare → Add a site
2. Cloudflare issues two nameservers (e.g. `xxx.ns.cloudflare.com`)
3. Update nameservers at the .sg registrar
4. Cloudflare picks up DNS within minutes; full propagation up to 24 hours
5. In Cloudflare Pages → jsd-website → Custom domains → add `jasonsimdistrict.sg` and `www.jasonsimdistrict.sg`
6. SSL is provisioned automatically

---

## Compliance (CEA)

The footer displays the required CEA compliance info on every page:

- Agency: Huttons Asia Pte Ltd · Agency Licence **L3008899K**
- Salesperson: Jason Sim · Salesperson Reg. **R052528Z**

Per the Council for Estate Agencies' Code of Practice, all marketing material for property agents in Singapore must display salesperson registration and agency licence numbers.

---

## Editing content

| To change… | Edit… |
|---|---|
| Hero headline / subhead / CTAs | `src/components/Hero.astro` (props) |
| Three agent categories | `src/components/AgentCategories.astro` |
| Two-pathway card text | `src/components/PathwayCards.astro` |
| JSD Ecosystem tools | `src/components/EcosystemGrid.astro` |
| AI workflow examples | `src/components/AIDemo.astro` |
| FAQ questions | `src/components/FAQ.astro` |
| Bio / credentials | `src/pages/about.astro` |
| Footer compliance | `src/components/Footer.astro` |

---

## Optional next steps

- **PostHog analytics** — sign up at posthog.com, add the snippet to `src/layouts/Base.astro` to track page views
- **Custom OG image (PNG)** — replace `public/og-default.svg` with a 1200x630 PNG for best preview-card support across platforms
- **AI Demonstration screenshots** — drop real workflow screenshots into `src/assets/` and reference them in `src/components/AIDemo.astro`
- **Blog** — add an Astro content collection in `src/content/blog/` once there's content worth publishing

---

## Sister brand

JSD links to **[Real Good Company](https://www.realgoodcompany.sg)** — Jason's consumer-facing real estate brand. Experienced RES at JSD can plug into Real Good Company's lead-gen infrastructure.

---

Built with Astro · Deployed on Cloudflare Pages · Designed with care.

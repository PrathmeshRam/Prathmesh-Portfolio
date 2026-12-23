# Prathmesh Ram — Personal Portfolio Website

A clean, production-ready personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**. Designed for fast editing from a single data file, persistent Dark & Light mode, responsive layouts, accessible interactions, and zero-friction GitHub + Vercel deployment.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`, CSS-first `@theme` tokens & `@custom-variant dark`)
- **Animations:** Framer Motion v12 (respects `prefers-reduced-motion`)
- **Icons:** Lucide React + custom inline brand SVGs (GitHub, LinkedIn, Instagram, X, YouTube)
- **Validation:** Zod v4 (shared schema for both client and server)
- **Contact Delivery:** Pluggable provider — server-side **Resend** Route Handler (`/api/contact`), **Web3Forms**, or **Formspree**
- **Theme:** Zero-dependency React 19 ThemeProvider with `localStorage` persistence, system-preference detection, and flash-free pre-hydration initialization

---

## Project Structure

```text
.
├── app/
│   ├── api/contact/route.ts    # Server-side contact handler (Resend + Zod + rate limit)
│   ├── globals.css             # Tailwind v4 tokens, light/dark themes, utility classes
│   ├── icon.svg                # PR monogram favicon
│   ├── layout.tsx              # Fonts, metadata, OpenGraph, theme init script
│   ├── not-found.tsx           # Custom 404 page
│   ├── page.tsx                # Main portfolio page assembling all sections
│   ├── robots.ts               # robots.txt generator
│   └── sitemap.ts              # sitemap.xml generator
├── components/
│   ├── icons/BrandIcons.tsx    # Inline SVG icons for GitHub, LinkedIn, Instagram, X, YouTube
│   ├── AboutSection.tsx        # Scannable About cards + visual/avatar slot
│   ├── AvatarFrame.tsx         # Portrait frame with PR monogram fallback
│   ├── ContactSection.tsx      # Validated contact form (Resend API / Web3Forms / Formspree)
│   ├── ExperienceSection.tsx   # Filterable timeline (Experience, Hackathons, Awards, Certs)
│   ├── Footer.tsx              # Minimal footer with nav, socials, and back-to-top link
│   ├── HeroSection.tsx         # Hero intro, role headline, CTAs, resume download, avatar
│   ├── Navbar.tsx              # Sticky nav with scroll spy, mobile menu & theme toggle
│   ├── ProjectModal.tsx        # Accessible case-study modal for project details
│   ├── ProjectsSection.tsx     # Filterable project showcase cards + conditional live demo button
│   ├── Providers.tsx           # ThemeProvider + MotionConfig wrapper
│   ├── SectionHeading.tsx      # Consistent numbered section header
│   ├── SkillsSection.tsx       # Grouped skill categories (Languages, Frameworks, DBs, Tools)
│   ├── SocialSection.tsx       # Full social & professional profile grid
│   ├── ThemeProvider.tsx       # Persistent Dark/Light theme state + init script
│   └── ThemeToggle.tsx         # Accessible theme switch button
├── data/
│   └── portfolio.ts            # Single source of truth for all editable content & links
├── lib/
│   └── contact-schema.ts       # Shared Zod v4 validation schema & error formatter
├── public/
│   ├── images/                 # Project visuals + place your profile.jpg here
│   └── resume.pdf              # Placeholder PDF — replace with your real resume
├── .env.example                # Documented environment variable template
├── eslint.config.mjs           # Next.js 16 flat ESLint config
├── next.config.ts              # Security headers & image config
├── postcss.config.mjs          # Tailwind v4 PostCSS plugin
└── tsconfig.json               # Strict TypeScript config
```

---

## Customizing Your Content

Almost every piece of text and every URL lives in **`data/portfolio.ts`**:

1. **Profile & Hero (`PROFILE`):** Update `name`, `roleHeadline`, `headlineTags`, `intro`, `availabilityLabel`, `location`, and optional `publicEmail`.
2. **Profile Photo:** Save your portrait as `public/images/profile.jpg` and set `avatarSrc: "/images/profile.jpg"` in `data/portfolio.ts`. Leave it `null` to display the styled `PR` monogram slot.
3. **Resume PDF:** Overwrite `public/resume.pdf` with your actual exported resume (keep the filename so the **Download Resume** button keeps working automatically).
4. **Projects (`PROJECTS`):** Replace the 4 sample entries with your real builds and swap images in `public/images/`. Set `demoUrl: null` to cleanly hide the **Live Demo** button for any project without a live deployment. Set `isSample: false` on every item to automatically remove the preview banner.
5. **Experience & Achievements (`EXPERIENCE_TIMELINE`):** Replace the sample entries with your real internships, hackathons, awards, and certifications, then set `isSample: false`.
6. **Social Links (`SOCIAL_LINKS`):** Update the URLs and handles for GitHub, LinkedIn, Instagram, X (Twitter), and YouTube.

---

## Environment Variables

Copy `.env.example` to `.env.local`:

```powershell
Copy-Item .env.example .env.local
```

| Variable | Visibility | Purpose |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical URL used for OpenGraph, `sitemap.xml`, and `robots.txt` |
| `NEXT_PUBLIC_CONTACT_PROVIDER` | Public | `"api"` (default, server-side Resend), `"web3forms"`, or `"formspree"` |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Public | Required only if `NEXT_PUBLIC_CONTACT_PROVIDER=web3forms` |
| `NEXT_PUBLIC_FORMSPREE_FORM_ID` | Public | Required only if `NEXT_PUBLIC_CONTACT_PROVIDER=formspree` |
| `RESEND_API_KEY` | **Server Only** | Required only if `NEXT_PUBLIC_CONTACT_PROVIDER=api` |
| `CONTACT_TO_EMAIL` | **Server Only** | Destination inbox for `/api/contact` |
| `CONTACT_FROM_EMAIL` | **Server Only** | Verified sender address (defaults to `onboarding@resend.dev` for initial testing) |

> **Security:** Never prefix `RESEND_API_KEY` or private credentials with `NEXT_PUBLIC_`, and never commit `.env.local`. `.gitignore` already excludes `.env*` while keeping `.env.example`.

---

## Local Setup (Windows PowerShell)

### 1. Prerequisites (if not installed yet)

```powershell
winget install OpenJS.NodeJS.LTS
winget install Git.Git
```

Close and reopen your terminal after installing, then verify:

```powershell
node -v
npm -v
git --version
```

### 2. Install dependencies & run locally

```powershell
cd "D:\Portfolio web"
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open `http://localhost:3000` in your browser.

### 3. Typecheck, lint, and production build

```powershell
npm run typecheck
npm run lint
npm run build
npm start
```

---

## Testing the Contact Form

Choose **one** option in `.env.local` (and restart `npm run dev` after editing `.env.local`):

### Option A — Server-Side Resend (`api`, default)
```env
NEXT_PUBLIC_CONTACT_PROVIDER=api
RESEND_API_KEY=re_your_api_key
CONTACT_TO_EMAIL=your-real-email@example.com
CONTACT_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
```
> With Resend's sandbox sender `onboarding@resend.dev`, you can send test emails to the email address registered on your Resend account. Verify a custom domain in Resend to receive messages from any sender configuration cleanly in production.

### Option B — Web3Forms (no backend key needed)
```env
NEXT_PUBLIC_CONTACT_PROVIDER=web3forms
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

### Option C — Formspree (no backend key needed)
```env
NEXT_PUBLIC_CONTACT_PROVIDER=formspree
NEXT_PUBLIC_FORMSPREE_FORM_ID=your_form_id
```

### Quick API Smoke Test (for Option A)

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/contact" `
  -Method Post `
  -ContentType "application/json" `
  -Body '{"name":"Test User","email":"test@example.com","subject":"Portfolio test","message":"Checking the contact API route handler end to end."}'
```

---

## Push to GitHub

1. Create an empty repository on GitHub (do **not** initialize with README or `.gitignore`).
2. Run:

```powershell
cd "D:\Portfolio web"
git init -b main
git status
git add .
git commit -m "Initial portfolio website for Prathmesh Ram"
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

---

## Deploy to Vercel

### Automatic Git Deployment (Recommended)
1. Sign in to [vercel.com](https://vercel.com) and click **Add New → Project**.
2. Import your GitHub repository.
3. Framework Preset will auto-detect as **Next.js**.
4. Under **Environment Variables**, add the exact variables you configured in `.env.local`:
   - `NEXT_PUBLIC_SITE_URL` (set to your deployed `https://<project>.vercel.app` or custom domain)
   - `NEXT_PUBLIC_CONTACT_PROVIDER`
   - Plus the matching key(s) for your chosen provider (`RESEND_API_KEY` + `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`, or `NEXT_PUBLIC_FORMSPREE_FORM_ID`).
5. Click **Deploy**. Every future `git push` to `main` triggers an automatic production deployment, and pull requests receive preview URLs automatically.

---

## Security Notes

- Security response headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) are configured in `next.config.ts`.
- `/api/contact` validates payloads with Zod v4, checks an anti-spam honeypot field, strips CR/LF from headers, escapes all HTML inside outgoing emails, and includes an in-memory per-IP rate limiter (for multi-region high traffic, swap the limiter for Upstash Redis).
- No private API keys or personal email credentials are committed or exposed to client bundles.

# Pearl Legacy — Website

A premium Next.js/TypeScript website for **Pearl Legacy**, a GTA-based general
contracting and home renovation company. Built to look and feel like a
high-end, editorial renovation brand: matte black, pearl white, and champagne
gold, with Playfair Display and Manrope typography.

## Deploying from GitHub (recommended)

This repo is ready to push to GitHub and deploy on Vercel:

1. **Push to GitHub.** Create a new repository on github.com, then from this
   folder run:
   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git branch -M main
   git push -u origin main
   ```
2. **Import into Vercel.** At vercel.com, "Add New Project" and pick this
   GitHub repo. Vercel auto-detects Next.js — no build settings to change.
3. **Add environment variables** in Vercel (Project Settings →
   Environment Variables). These are NOT in the repo for security; copy the
   names from `.env.local.example`:
   - `RESEND_API_KEY` — your key from resend.com
   - `CONTACT_TO_EMAIL` — pearllegacycontracting@gmail.com
   - `ESTIMATE_TO_EMAIL` — pearllegacycontracting@gmail.com
4. **Deploy.** Vercel builds and gives you a live URL. Then connect the
   real domain (Project Settings → Domains) and verify that same domain in
   Resend so lead emails don't land in spam.

> The contact and estimate forms only send email once `RESEND_API_KEY` is set
> in the deployment environment. Until then they show a "not configured yet"
> message rather than failing silently. See "Forms & Email Setup" below.

## Getting Started (local development)

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

> Note: on first build, Next.js downloads Playfair Display, Cinzel, and
> Manrope from Google Fonts. An internet connection is required for `npm run
> build` / `npm run dev` to succeed.

## Build for Production

```bash
npm run build
npm run start
```

The site is a static-friendly Next.js App Router project and deploys cleanly
to Vercel, or any Node hosting environment.

## Project Structure

```
src/
  app/                  Route segments (App Router)
    page.tsx            Home
    about/              About
    services/           Services (all 10 services, deep-linkable by #slug)
    portfolio/           Portfolio grid + [slug] case study pages
    reviews/            Reviews
    blog/               Blog index + [slug] article pages
    contact/            Contact page + form
    free-estimate/      Lead-qualifying estimate form
    layout.tsx          Global shell, fonts, SEO metadata, schema.org JSON-LD
    sitemap.ts          Auto-generated sitemap.xml
    robots.ts           Auto-generated robots.txt
  components/
    layout/             Header, MobileNav, Footer
    ui/                 Button, SectionHeading, PlaceholderImage, FadeIn
    sections/           ServiceCard, PortfolioCard, TestimonialCard,
                         ProcessStep, CTASection, BlogCard, ContactForm,
                         EstimateForm, PortfolioGallery
  data/
    site.ts             ALL editable site content lives here: services,
                         portfolio projects, testimonials, blog posts,
                         process steps, values, nav, and contact info.
```

## Editing Content

Almost everything on the site — service descriptions, portfolio case
studies, testimonials, blog posts, the process timeline, and company
contact details — is centralized in **`src/data/site.ts`**. Edit that file
and the whole site updates; you generally don't need to touch page files to
change copy.

## Brand Assets

Your logo is wired into the site in `public/brand/`:

- `pearl-legacy-monogram.png` — crown + "PL" crest only (no wordmark), used in the header, mobile nav, footer, and as a small accent above the hero headline.
- `pearl-legacy-logo-full-trim.png` — the full lockup (crest + "PEARL LEGACY" + tagline + service line), trimmed tight, available for anywhere you want the complete mark (e.g. a print sheet, an OG/social share image, or a larger footer treatment).

The browser favicon, `icon.png` (tab icon), and `apple-icon.png` (iOS home-screen icon) were generated from your crest and live in `src/app/` — Next.js serves them automatically, no extra configuration needed.

## Replacing Placeholder Images

Every image on the site is currently an elegant, labeled placeholder
(`PlaceholderImage` component) with a gold corner-bracket frame, so the
layout is fully ready for real photography. To swap in real photos:

1. Add your image files to `public/images/`.
2. Replace the relevant `<PlaceholderImage label="..." />` usage with
   Next.js's `<Image src="/images/your-photo.jpg" alt="..." fill />`
   (import `Image` from `"next/image"`), keeping the same wrapping
   `aspect-*` class for consistent proportions.

The `corner-frame` gold-bracket styling in `globals.css` can be kept on real
photography too — it's the site's signature visual motif and works well
layered over real imagery.

## Design System

| Token | Value |
|---|---|
| Matte Black | `#0D0D0D` |
| Charcoal | `#1A1A1A` |
| Pearl White | `#F5F5F2` |
| Clean White | `#FFFFFF` |
| Champagne Gold | `#C8A96B` |
| Soft Gray | `#D8D8D8` |
| Headings | Playfair Display |
| Eyebrows / Signature | Cinzel |
| Body | Manrope |

All tokens are defined in `tailwind.config.ts` and available as Tailwind
utilities (`bg-matte-black`, `text-gold`, `font-display`, etc.).

## SEO

- Per-page metadata (title, description) is set via Next.js `Metadata`
  exports on every route.
- `GeneralContractor` (LocalBusiness) JSON-LD schema is injected globally in
  `layout.tsx` — update the phone, email, and address there once real
  business details are finalized.
- `sitemap.xml` and `robots.txt` are generated automatically from
  `src/data/site.ts`, including every service, portfolio case study, and
  blog post.
- Update `siteConfig.url` in `src/data/site.ts` to your live production
  domain before launch.

## Forms & Email Setup

`ContactForm` and `EstimateForm` submit to their own API routes
(`src/app/api/contact/route.ts` and `src/app/api/estimate/route.ts`), which
send email via [Resend](https://resend.com). To make forms actually deliver
email:

1. Create a free account at [resend.com](https://resend.com) and get an API key.
2. Copy `.env.local.example` to `.env.local`.
3. Fill in `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `ESTIMATE_TO_EMAIL`.
4. Restart the dev server (`npm run dev`) so the new environment variables load.

Until those variables are set, both forms will show a clear error message
("This form isn't fully configured yet...") instead of silently failing or
pretending to succeed — check your terminal/server logs for the specific
missing variable.

Both routes include a hidden honeypot field as basic bot protection. Neither
route currently attaches uploaded photos from the estimate form to the
email — see the comment in `api/estimate/route.ts` for how to extend that if
you need it (e.g. uploading to Vercel Blob/S3 and linking the files, or
switching to multipart form parsing with attachments).

**Before going live**, replace the `from` address in both routes
(`onboarding@resend.dev`) with a verified sending domain in your Resend
account, or Resend will reject/flag the emails.

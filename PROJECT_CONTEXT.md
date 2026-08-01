# Cad Labs Website — Project Context

## What this project is

The public marketing website for **Cad Labs Technology LLP**, a Salesforce (CRM) + Odoo (ERP) implementation and consulting partner based in Ahmedabad, India, also serving US/Canada clients. This folder is a **ground-up Apple-style redesign** of the existing live site (originally built at `/Users/akshay/Documents/antigravitywebsiteforcadlabs`, which remains untouched as a reference/fallback).

- **Company:** Cad Labs Technology LLP ("The Cad Labs")
- **Tagline:** "Elevating businesses through technology."
- **Positioning:** platform-agnostic Salesforce + Odoo consultancy — CRM/ERP implementation, customization, data migration, and a proprietary GST ↔ Odoo integration
- **Domain:** https://www.thecadlabs.com
- **Contact:** akshay@thecadlabs.com · India +91 73834 97585 (alt +91 88666 17388) · US/Canada +1 (382) 882-0867
- **Address:** Mondeal Heights, B Wing, 6th Floor, Sarkhej-Gandhinagar Hwy, near Novotel Hotel, Ahmedabad, Gujarat 380015

## Redesign brief

- **Visual direction:** classic Apple-style — full-bleed sections alternating dark (`#000`/`#1d1d1f`-style) and light backgrounds, huge confident type with tight letter-spacing, generous whitespace, system-font stack (`-apple-system, BlinkMacSystemFont` first, Inter as cross-platform fallback), subtle scroll-triggered reveals.
- **Content:** all existing copy, services, the real Valance International case study, testimonials, GST-Odoo feature details, and contact/business-card functionality are **preserved as-is** — this is a visual/structural rebuild, not a content rewrite.
- **Stack:** kept as-is — React 19 + Vite + react-router-dom + lucide-react. No CSS framework; hand-written CSS with a proper design-token system (new, replacing the old ad hoc variables).
- Full plan lives at `/Users/akshay/.claude/plans/http-localhost-5173-can-you-read-recursive-lagoon.md`.

## Site structure / routes

| Route | Page | Notes |
|---|---|---|
| `/` | Home | Hero, stats, "why us" grid, industries, Salesforce/Odoo platform overview, GST-Odoo highlight, methodology timeline, testimonials, closing CTA |
| `/services` | Services | Salesforce services, Odoo services, GST-Odoo integration deep-dive (`#gst-odoo-integration` anchor) |
| `/projects` | Projects | Case-study grid (currently one real project: Valance International — Odoo ERP implementation) with expandable detail panel |
| `/blogs` | Blogs | Article list (currently one real post) |
| `/blogs/:id` | BlogPost | Single hardcoded article per id |
| `/card/:slug` | BusinessCard | Standalone digital business card (bypasses main nav/footer), vCard download + native share, currently one card: `akshay` |

## `design-assets/` folder

Staging folder for brand-kit exports the user drops in manually. As of this redesign, it holds the **full current brand kit** (Main lockup, standalone Icon, 8 favicon concepts, individual line-art mark pieces — each in svg/png/jpg × black/white/color/line variants). The relevant ones have been copied into `public/` with clean names (below) and wired into the components; this folder itself is not read by the build.

## Current brand assets in use (do not remove)

Copied from `design-assets/` into `public/` for this redesign:
- `public/favicon.svg` ← "Favicon 5" (solid black square, blue→purple gradient mark) — chosen over the more candy-colored gradient-background favicon options for a more restrained, Apple-like tab icon
- `public/brand-logo-black.svg` ← "Main - Black" — full wordmark, dark text, for **light-section** nav/footer
- `public/brand-logo-white.svg` ← "Main - White" — full wordmark, white text, for **dark-section** nav/footer
- `public/brand-icon.svg` ← "Icon - Color" — standalone gradient mark (no text), used for the collapsed/scrolled nav state and anywhere a compact mark is needed; reads fine on both light and dark backgrounds
- `public/brand-icon-black.svg` / `public/brand-icon-white.svg` — flat monochrome versions of the mark, for special surfaces (e.g. inside a solid-colored button) where the gradient doesn't work
- `public/brand-line-a.png`, `brand-line-c.png`, `brand-line-d.png` — the mark's three components (the "C" bracket, the "N" wave, the "D" bracket) exported individually as white line art; used as subtle decorative watermark elements in dark hero sections
- `public/akshay_profile.jpg` — business-card headshot (unchanged)

## Known cruft (unreferenced, safe to remove)

`public/logo.svg`, `public/logo.png`, `public/logo1.png`, `public/logo2.png`, `public/logo-symbol.png`, `public/icons.svg` (dead sprite sheet, superseded by lucide-react), `public/Visiting Card.png`, `public/brand-icon-line.svg` (superseded by the line-art pieces above), `src/assets/hero.png`, `src/assets/vite.svg`, `src/assets/react.svg` (Vite scaffold leftovers). `public/JPGS & PNGS/` and `design-assets/` itself are raw designer export dumps — useful as brand-kit source material but not wired into the site.

## Known content gaps (pre-existing, not introduced by this redesign)

- Only one real project case study (Valance International) and one real blog post exist — both architectures are built to scale to more entries later.
- Home page testimonials (Liam Patel, Sofia Delgado, Aarav Kapoor) appear to be placeholder/fictional, distinct from the one real case study.
- Footer social links, legal links (Privacy/Terms/Sitemap), and "Careers" are placeholders (`href="#"`).
- No real lead-capture form exists — all "Contact Us" CTAs point to the footer's click-to-call/WhatsApp/email links.

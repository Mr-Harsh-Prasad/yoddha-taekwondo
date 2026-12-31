# Yoddha Taekwondo Academy

AI Studio applet for **Yoddha Taekwondo Academy** — a mobile-first, bilingual (EN | हिंदी) Taekwondo academy website for Polo Field Indoor Hall, Laheriasarai, Darbhanga, Bihar, India.

Built with Next.js 15 (App Router), React 19, Tailwind CSS 4, TypeScript, GSAP, and Lucide React. Deployed via Google AI Studio.

## Live

AI Studio app: https://ai.studio/apps/e1b7929a-9d27-454d-9737-2f5a3a360787

## Architecture

### 3-Tab AppTabShell (`components/shell/AppTabShell.tsx`)
A horizontal translate3d shell with swipe gestures, floating bottom nav, and language toggle. Three tabs:

| Tab | Path | Description |
|-----|------|-------------|
| **Yoddha** | `/` | Kinetic Editorial vertical-scroll experience with GSAP side-entry headlines, belt-color bands (White→Black), upgraded Coach spotlight, gallery lightbox, and Academy Standards strip. Replaces the former DepthZoomTunnel. |
| **Taekwondo** | `/taekwondo` | Searchable syllabus with category chips. Includes `ko-KR` Web Speech API tap-to-pronounce for the five Korean tenets and basic class commands, a localStorage Belt Readiness self-checker (6 stages × 3 pillars), and an interactive First-Day Checklist. |
| **Booking** | `/booking` | Trial session booking with Next-6-training-days pill picker (skips Sundays), 3-tap Program Recommender, WhatsApp click-to-chat handoff, `.ics` calendar download, sticky mobile quick-action bar, and admission form PDF. |

### Bilingual Support (EN | हिंदी)
`components/providers/LanguageProvider.tsx` — React context with `lang: "en" \| "hi"`, persisted to `localStorage` (key: `yoddha_lang_v1`). Translations live in `config/translations.ts`. Accessible from all three tabs via the language toggle pill in the shell.

### PWA
`app/manifest.ts` + `public/sw.js` — Progressive Web App support for installable, offline-capable use on mobile.

## Academy Details

- **Name:** Yoddha Taekwondo Academy
- **Venue:** Polo Field Indoor Hall, PWD Colony, Laheriasarai, Darbhanga, Bihar 846001, India
- **Schedule:** Monday – Saturday, 4:00 PM – 6:30 PM IST (Sunday closed)
- **Head Coach:** Kanhaiya Khandelwal (Black Belt)
- **WhatsApp:** +917700839835
- **Instagram:** `@yoddha_taekwondo_academy_03` (academy), `@kanhaiya_tkd_03` (coach)
- **Admission Form:** `/admission-form/yoddha-admission-form.pdf`
- **Rating:** 5.0 / 5.0 (6 Google Reviews)

## Local Setup & Build

### Prerequisites
- Node.js 18+

### Install
```bash
npm install
```

### Environment
Copy `.env.example` to `.env.local` and set your `GEMINI_API_KEY`:
```bash
cp .env.example .env.local
```

### Run Locally
```bash
npm run dev
```
Opens at `http://localhost:3000`.

### Build
```bash
npm run build
```

### Lint
```bash
npm run lint
```

### Start Production
```bash
npm start
```

## Key Files

- `config/site.ts` — Site metadata, programs, belt journey, tenets, schedule, FAQs
- `config/academyData.ts` — Coach profile, affiliations, admission/brochure PDF links
- `config/translations.ts` — EN / हिंदी translation dictionary
- `components/providers/LanguageProvider.tsx` — Bilingual context provider
- `components/shell/AppTabShell.tsx` — 3-tab shell with swipe and language toggle
- `components/home/YoddhaScrollView.tsx` — Kinetic Editorial home scroll view
- `components/taekwondo/TaekwondoView.tsx` — Searchable syllabus with pronunciation + readiness tracker
- `components/booking/BookingForm.tsx` — WhatsApp booking form with recommender, pills, `.ics` export
- `components/booking/BookingView.tsx` — Booking page with quick-action bar
- `lib/batch-status.ts` — Live IST batch status badge
- `public/sw.js` — Service worker for PWA
- `app/manifest.ts` — Web app manifest

## Notes

- The admission PDF was renamed from `yoddha admission forn.pdf` to `yoddha-admission-form.pdf`; all references updated.
- `DepthZoomTunnel` and `TunnelHUD` were removed from the home tab (no longer imported); the former tunnel files remain as orphaned source but are not linked.
- No backend is required — booking uses WhatsApp click-to-chat (`wa.me`).
- All `localStorage` keys are prefixed with `yoddha_` (e.g., `yoddha_lang_v1`, `yoddha_belt_progress_v1`, `yoddha_first_day_v1`).

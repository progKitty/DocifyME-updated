# DocifyME — Frontend Prototype (Hackathon Preliminary Submission)

A responsive, frontend-only React + Vite prototype demonstrating **DocifyME**, a voice-first healthcare navigation, smart appointment booking, post-visit care loop, syndromic outbreak early-warning, and rising-specialist discovery platform tailored for Bangladesh.

## Folder Structure

```text
├── index.html                          # Entry HTML with Manrope, DM Sans & JetBrains Mono fonts
├── metadata.json                       # Application metadata
├── package.json                        # Project scripts and dependencies
├── vercel.json                         # Static SPA rewrite rules for Vercel
├── vite.config.ts                      # Vite + Tailwind CSS v4 configuration
└── src
    ├── App.tsx                         # Main shell, 3-zone top bar with logo, EN/বাংলা switcher & routing
    ├── index.css                       # Global Tailwind import, typography & reduced-motion rules
    ├── main.tsx                        # React mount entry
    ├── assets/images/                  # Generated specialist portrait assets
    ├── data
    │   └── mockHealthcareData.ts       # Sample doctors, scenarios, reminders & upazila data
    └── components
        ├── DocifyLogo.tsx              # Geometric brand mark SVG rendered beside DocifyME
        ├── OverviewSection.tsx         # Hero with Feature 1 (1000 concept), 4 layers & SMS/Privacy pass
        ├── VoiceAccessDemoView.tsx     # Telephone-first simulated call + live call-desk & nurse handoff
        ├── SmartBookingView.tsx        # Guided symptom chat, direct booking, red-flag override & 24h waitlist
        ├── CareLoopView.tsx            # Medication reminders, Rx scan, chronic loop, AI rehab & OTP history
        ├── SpecialistsView.tsx         # Rising specialists, alternative matching, Doctor Workspace & feedback
        ├── HospitalOutbreakView.tsx    # Upazila heatmap, baseline monitor & emergency bay readiness
        └── FloatingAssistant.tsx       # Fixed bottom-right robot navigation guide mascot
```

## Included Screens & Stakeholder Workflows

- **Overview (`OverviewSection`)**: Depicts Feature 1's missed-call-back Bangla voice concept (`1000` illustrative shortcode), the 4 healthcare access gap layers, and an interactive standard vs. anonymous privacy-mode guidance SMS preview with female/male doctor preference.
- **Voice Access Demo (`VoiceAccessDemoView`)**: Interactive phone-call simulation (`Idle` -> `Calling` -> `Connected` -> `Ended`) with natural Bangla & English options, selectable caller responses, low-confidence human nurse handoff trigger, optional browser speech playback, live transcript, urgent referral path (including snakebite referral without unverified medical advice), and a synchronized **Call-Desk / Assistant View**.
- **Smart Booking (`SmartBookingView`)**: Switch between **Guided Symptom Booking** (scripted symptom chat, pre-visit summary, deterministic emergency red-flag overrides) and **Instant Direct Booking** (select sample specialist & time slot directly), plus an interactive 24-hour automated waitlist reallocation simulator.
- **Care Loop (`CareLoopView`)**: Sample Bangla voice/SMS medication reminders, handwritten prescription scan preview, chronic care follow-up retention loop, AI-guided physiotherapy posture preview with pain-triggered safety pause & auto-delete notice, and consent-locked unified medical history (unlockable via demo SMS OTP `4829`).
- **Specialists & Doctor Workspace (`SpecialistsView`)**: Filterable sample rising-specialist directory with complexity-benchmarked recovery rates, smart alternative matching for waitlisted doctors, simulated booking/waitlist requests, private doctor-only constructive feedback modal, and a **Doctor Workspace** tab showing incoming pre-visit summaries and private feedback.
- **Hospital & Outbreak Hub (`HospitalOutbreakView`)**: Geographic upazila intensity heatmap with syndrome filters, syndromic baseline surveillance table, coordinated DGHS/hospital surge preparation actions, en-route emergency bay readiness alerts, and OPD slot utilization.
- **Floating DocifyME Guide (`FloatingAssistant`)**: Fixed bottom-right SVG robot assistant with reduced-motion float, dismissible welcome bubble, and quick navigation actions.

## Simulated Features & Prototype Limitations

Per hackathon rules prior to **December 11, 2026 at 12:00 PM Bangladesh time**, this repository is strictly a static frontend prototype:

- **No backend, database, or external APIs**: All doctors, facilities, fees, appointments, outbreak counts, reminders, and medical records are fictional sample data stored in frontend memory.
- **No real telephony or SMS gateway**: The Voice Access Demo and `1000` shortcode illustrate the intended phone-call experience only; no real phone calls or SMS messages are sent.
- **No live AI inference or clinical advice**: Chat and triage flows use scripted frontend logic; no medical diagnosis, prescription, or unverified emergency treatment instructions are generated.
- **No real payments or hospital reservations**: Booking confirmations represent local UI state only.

## Local Development

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

## Type-Checking & Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Deployment (GitHub Pages / Vercel / Netlify)

This is a Vite + React TypeScript app, so static hosts must serve the compiled `dist/` folder produced by `npm run build` (serving the raw root `index.html` directly results in a blank page because browsers cannot execute `/src/main.tsx` without compilation).

### GitHub Pages (Automatic via GitHub Actions)

1. Push this repository (including `.github/workflows/deploy.yml`) to the `main` branch on GitHub.
2. In your GitHub repository, open **Settings -> Pages**.
3. Under **Build and deployment -> Source**, select **GitHub Actions** (instead of "Deploy from a branch").
4. GitHub will automatically run `npm install` and `npm run build` and publish `dist/` with relative asset paths (`base: './'`).

### Vercel / Netlify

Set the build command to `npm run build` and the output directory to `dist`.


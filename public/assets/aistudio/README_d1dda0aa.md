# DocifyME — React Frontend Prototype

A responsive, frontend-only prototype for the Aethermind submission.

## Included screens

- Overview dashboard
- Voice access demonstration (simulated call; no real telephony)
- AI-guidance chat preview (scripted responses; no external AI API)
- Find care / sample doctor directory
- Appointment request flow (local demo state only)
- Care Companion reminder interactions
- Referral journey tracker
- Hospital Partner Hub preview

## Important prototype boundaries

This project is intentionally frontend-only. It does not connect to a backend, database, hospital, doctor, telecom operator, external AI model, SMS gateway, prescription system, or real patient records. All doctors, branches, appointments, patient names, reminders, counts and referral records are fictional sample data. Do not present a simulated appointment as a real booking or a patient-reported reminder response as verified medication intake.

The voice and chat screens demonstrate intended user flows only. No real medical advice or diagnosis is provided.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build for deployment

```bash
npm run build
npm run preview
```

The production build is generated in `dist/`.

## Deploy

The project can be deployed to Vercel, Netlify or another static hosting provider. Use the default Vite build command `npm run build` and output directory `dist`.

## Competition compliance reminder

The Aethermind rulebook states that the Round 1 repository and deployed prototype may contain only a static frontend mockup and documentation before the official build window. Keep backend, database, API integration and AI implementation out of this repository until the permitted build period begins. Add the actual tools and external services used later to the repository README as required by the rules.

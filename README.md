# SleepTide

Slow evenings. Deep nights.

SleepTide is a calm sleep routine companion. Follow tonight's wind down checklist down a gentle night timeline, log each night with its bedtime, wake time and quality, keep a soft streak, and get one short wind down tip at a time from a sleep coach that looks at how your evening is actually going.

Built by Aryanmouli Cherupalli.

> General wellness only, not medical advice. SleepTide shares everyday wind down ideas and a simple sleep log. It does not diagnose or treat any condition. If sleep problems keep troubling you, please talk with your doctor.

## Who it helps

- Anyone whose evenings run late on screens and who wants a calm, repeatable way to wind down.
- People who like a simple sleep log — bedtime, wake time, quality — without wearables or complicated charts.
- Families and caregivers who want a gentle shared evening routine with big, clear steps.

## Features

- **Tonight timeline** — the wind down checklist flows down a night timeline with moon-dot toggles; tonight's readiness score sits up top as a big serif number beside a moon that fills with light as you finish steps.
- **Sleep log** — log each night with bedtime and wake time chips, a quality rating from 1 to 5 with plain labels, and an optional note; durations are worked out for you.
- **Gentle streak** — nights logged at Fair quality or better build a streak; average quality is shown alongside, kindly and without pressure.
- **Checklist editor** — add your own wind down steps with times, remove ones that do not fit, tick from either screen, and start tonight fresh in one tap.
- **Sleep coach** — one short plain wind down tip based on tonight's checklist progress, the time of day, your bedtime and recent quality. Labelled LIVE AI when the hosted service answers and DEMO when the on-device demo coach answers.
- **History and reuse** — past nights with quality bars, plus a saved history of logged nights with one tap reuse and a clear history control. Add a night selections start fresh every visit.
- **Accounts** — Welcome gate with Continue with Google, Create account (name, email, password, confirm password), Log in with Forgot password, or Continue without an account. Signed in users stay signed in; guest mode is per visit only. Profile editor with picture, display name, password reset and sign out.
- **Demo data** — a seeded demo checklist (5 steps, 2 done, readiness 40) and 3 demo logged nights with a 3 night streak, all clearly labelled DEMO and clearable in Settings.

## Live web link

Live link coming soon (Vercel deploy is a publish step). The web build is produced with `npx expo export --platform web` and served from `dist` with clean URLs.

## Design

The design lives in [DESIGN.md](DESIGN.md): the "midnight calm" identity (deep indigo #1B2140 + lavender #A78BFA + moon cream #F6F1E7 on dark navy, Playfair Display serif type, flat dark bottom tab bar, vertical night timeline, moon-filling refresh motif), tokens, the full screen inventory, the transition plan, and per screen quality and distinctness scores. No separate Figma file was created for this app; DESIGN.md is the design record.

## How to run

### App (Android / iOS / web)

```bash
npm install
npm run start        # Expo dev server
npm run web          # web in the browser
npm run android      # Android (Expo Go or a dev build)
```

iOS runs via Expo Go or the live web app; there is no App Store publication. Android APK builds use the preview profile in `eas.json` or the GitHub Actions workflow in `.github/workflows/build-apk.yml`.

### Backend (Java / Spring Boot, in `backend/`)

```bash
cd backend
./mvnw test
GEMINI_API_KEY=<server-side only> ./mvnw spring-boot:run
```

The backend serves `POST /api/coach` with `{ "checklistDone": 3, "checklistTotal": 5, "bedtime": "10:30 PM", "recentQuality": 4, "hour": 21 }` and returns one short tip and a `source` of `live` or `demo`. Without `GEMINI_API_KEY` it answers with its rule-based demo coach, labelled DEMO. The key is server side only and never appears in app code or this repo. The backend is build-verified (compiled and tested locally); the app uses its on-device demo coach, labelled DEMO, until a backend URL is configured.

Firebase accounts are wired in code (platform-split modules, owner-only Firestore rules in `firestore.rules`) but no Firebase project is configured in this build, so the app runs in full local and guest mode with `firebaseConfigured = false` and TODO-SLEEPTIDE placeholders.

## Tech stack

React Native + Expo (SDK 58) + TypeScript, one codebase for Android, iOS and web; expo-router; react-native-reanimated and gesture-handler; react-native-svg for the moon mark; expo-blur, expo-linear-gradient, expo-haptics; Java 17 + Spring Boot 3.3.5 backend calling Google Gemini (gemini-3.5-flash-lite) server-side; Firebase Authentication and Firestore (when a project is configured).

## License

MIT License — Copyright (c) 2026 Aryanmouli Cherupalli. See [LICENSE](LICENSE).

© 2026 Aryanmouli Cherupalli

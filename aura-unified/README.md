# AURA unified frontend

One Vite + React project combining the authentication, welcome pages, and patient onboarding quiz.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Demo authentication

The current `src/api.js` uses browser-only demo functions. The demo OTP is `123456`. This is not production authentication and does not securely store accounts or profile data. Connect a backend before real use.

## Routes

- `/` — login/register
- `/verify-otp` — email OTP demo
- `/patient/welcome` — patient welcome
- `/patient/onboarding` — patient onboarding quiz (patient only)
- `/doctor/welcome` — doctor welcome
- `/doctor/profile` — doctor profile setup placeholder
- `/patient/dashboard` and `/doctor/dashboard` — dashboard placeholders

Patient onboarding is only linked from the patient welcome page. The doctor welcome page links to doctor profile setup instead.

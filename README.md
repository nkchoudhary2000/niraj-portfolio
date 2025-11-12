# Niraj Choudhary - Python Developer Portfolio

A production-ready portfolio built with Next.js (App Router), Tailwind CSS, shadcn/ui primitives, and Firebase. It features dynamic Firestore content, admin CRUD, contact automation, and Vercel-ready deployment.

## Prerequisites

- Node.js 18+
- npm (or pnpm/yarn)
- Firebase project with Firestore, Storage, Auth (Google), and Functions enabled
- Vercel account for deployment

## Getting started

1. Install dependencies
   ```bash
   npm install
   ```
2. Duplicate environment file and fill values
   ```bash
   cp .env.example .env.local
   ```
3. Configure Firebase (Firestore, Storage rules, Google Auth, Functions)
4. Generate shadcn styles (already included) and run the dev server
   ```bash
   npm run dev
   ```
5. Seed Firestore with defaults (requires admin credentials in `.env.local`)
   ```bash
   npm run seed
   ```
6. Deploy to Vercel (`vercel`) and connect Firebase Functions if needed.

## Environment variables

`.env.local`

```
NEXT_PUBLIC_SITE_URL=http://localhost:3000
REVALIDATE_SECRET=generate-strong-secret

NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n
```

`functions/.env`

```
SENDGRID_API_KEY=
TO_EMAIL=you@example.com
FROM_EMAIL=portfolio@yourdomain.com
SLACK_WEBHOOK_URL=
SITE_REVALIDATE_URL=https://your-vercel-domain.vercel.app/api/revalidate
REVALIDATE_SECRET=the-same-secret
```

## Admin access

1. Sign in via `/admin` using Google Auth.
2. Grant the user an `admin` custom claim (Firebase Admin SDK or Console).
3. Admin panel exposes CRUD for Projects, Testimonials, Settings, and Contacts. Images upload to Firebase Storage.
4. Middleware protects `/admin`, and cloud functions trigger ISR revalidation after writes.

## Revalidation

- Server route `/api/revalidate` expects `REVALIDATE_SECRET`.
- Firebase Functions (`functions/index.ts`) hit this endpoint whenever projects or settings change.

## Contact workflow

- Public form writes to Firestore `contacts` collection.
- Cloud Function `sendContactEmail` emails via SendGrid and optionally posts to Slack.

## Commands

- `npm run dev` - start dev server
- `npm run build` - production build
- `npm run lint` - ESLint
- `npm run seed` - seed Firestore defaults
- `npm run format` - run Prettier

## Deployment checklist

- `npm run build` should pass
- Configure Vercel env vars
- Deploy functions (`firebase deploy --only functions` if using Firebase)
- Update DNS/custom domain as needed

## Granting admin claims

Run once with Firebase Admin SDK (Node REPL/script):

```ts
import admin from "firebase-admin";
admin.initializeApp();
await admin.auth().setCustomUserClaims("<uid>", { admin: true });
```

Sign the user out/in to refresh claims.

## Revalidation wiring

`functions/index.ts` revalidates `/`, `/projects`, and individual project slugs after writes. Ensure `SITE_REVALIDATE_URL` points to your deployed `/api/revalidate` endpoint and secrets match.

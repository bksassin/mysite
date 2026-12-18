# Brandon Sassin portfolio

Next.js 16 + Tailwind v4 site, moved out of the AI Headquarters repo. Dev and prod servers run on port 3100 (not 3000).

Theme: "Garage / Motorsport" in Performance Blue. The theme stylesheet is `app/theme.css` (every selector scoped under the `.garage` root rendered by `app/layout.tsx`); `app/globals.css` only holds the Tailwind import, base page colors and the scrollbar. Components live in `app/components/`. The previous cyan "ocean" theme is preserved in `../portfolio1-ocean-backup-2026-12-17/`, and the design explorations (three layout mockups plus accent palette shots) are in `mockups/`.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3100](http://localhost:3100) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Deploying

The site is a static export (`next.config.ts` sets `output: "export"`) hosted on Firebase Hosting, project `bsassin-port`, serving brandonsassin.com.

- **Automatic:** every push to `main` runs `.github/workflows/firebase-hosting-merge.yml`, which builds and deploys to the live channel. Pull requests get a temporary preview URL from `firebase-hosting-pull-request.yml`.
- **Manual:** `npm run build` then `firebase deploy --only hosting` (needs the Firebase CLI logged in).
- The deploy credential is the repo secret `FIREBASE_SERVICE_ACCOUNT_BSASSIN_PORT`, created by `firebase init hosting:github`.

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

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Publication sync

Run `npm run publications:sync` with Node.js 24 or later to check OpenAlex and print candidates without writing to the archive. It scans from January 2026 by default. Pass `-- --since YYYY-MM-DD` to use a different date locally. Add confirmed OpenAlex author IDs and, when known, join dates to the current roster in `app/people/members.ts`. A free `OPENALEX_API_KEY` is optional locally and gives the weekly workflow its own rate limit when added as a GitHub Actions secret.

The site reads `app/publications/reviewed.json` for entries proposed by the sync. A reviewer should verify each candidate against its source and confirm it was authored during SAiDL membership. Remove ineligible entries from the PR and put their OpenAlex IDs in `ignoredOpenAlexIds` to avoid proposing them again. The sync reports possible preprint upgrades for manual review. It leaves the historical archive in `app/publications/archive.ts` available for hand edits.

For each new proposal, the sync imports the OpenAlex abstract when it can confirm a CC BY or CC0 license for the source. The Abstract dropdown displays the text with a plain-text license notice. For papers without a reusable abstract, reviewers can add an original `summary` to display in a Summary dropdown.

Keep the website changes and `.github/workflows/publications-sync.yml` together on `vercel`. In GitHub repository settings, set the default branch to `vercel` so GitHub can run the schedule from that branch. The workflow checks out `vercel` and targets it for review PRs. Enable **Allow GitHub Actions to create and approve pull requests** in repository settings for PR creation. A manual run defaults to the read-only scan. The Monday schedule opens a PR only when there are new candidates and no existing publications PR is open.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

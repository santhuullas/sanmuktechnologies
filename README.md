# Sanmuk Technologies website

A static-export Next.js corporate website starter for `sanmuktechnologies.com`.

## Requirements
- Node.js 20 or later
- npm
- A GitHub account
- A Cloudflare account

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Build static website
```bash
npm run build
```
The static site is generated in the `out` directory.

## Deploy to Cloudflare Pages
1. Push this project to a GitHub repository.
2. In Cloudflare, open Workers & Pages → Create application → Pages → Connect to Git.
3. Select the repository and production branch `main`.
4. Build command: `npx next build`
5. Build output directory: `out`
6. Deploy.
7. After a successful deployment, add `sanmuktechnologies.com` and `www.sanmuktechnologies.com` under Custom domains.

## Before publishing
Replace the placeholder company copy with verified company details. Add your real business address, phone number, legal company details, privacy policy and contact form handling only when those details are confirmed. The contact CTA currently opens the visitor's email app at `info@sanmuktechnologies.com`; it does not create a mailbox.

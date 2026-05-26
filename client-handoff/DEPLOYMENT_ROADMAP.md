# Technonext Deployment Roadmap

## 1. Review Locally

Run:

```bash
npm run dev
```

Open `http://localhost:3000` and review:

- Homepage hero and dashboard visual
- Services and logistics solution pages
- Blog listing and article pages
- Contact form
- Mobile menu and sticky CTA

## 2. Final QA

Run:

```bash
npm run typecheck
npm run lint
npm run build
```

All three commands must pass before deployment.

## 3. Git Upload

Recommended repository name:

```txt
technonext-enterprise-website
```

Commit source files only. Do not commit:

- `.next/`
- `node_modules/`
- `.env.local`
- `.vercel/`
- `.runtime/`
- `*.tsbuildinfo`
- `public/brand/`

## 4. Vercel Import

Import the GitHub repository into Vercel.

Use:

- Framework Preset: Next.js
- Install Command: `npm ci`
- Build Command: `npm run build`
- Node.js Version: `20.x`
- Root Directory: repository root

## 5. Production Environment

Set:

```txt
NEXT_PUBLIC_SITE_URL=https://technonext.com
LEAD_WEBHOOK_URL=<CRM or automation webhook, optional>
```

## 6. Launch

After approval, connect the production domain in Vercel, verify DNS, and redeploy.

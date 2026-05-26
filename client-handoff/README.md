# Technonext Client Handoff Package

Project: Technonext Technologies enterprise logistics-tech website

This folder contains non-runtime handoff notes. It is not required for the Vercel build.

## Local Preview

```bash
npm install
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Production QA

```bash
npm run typecheck
npm run lint
npm run build
```

## Vercel Settings

- Framework Preset: Next.js
- Install Command: `npm ci`
- Build Command: `npm run build`
- Node.js Version: `20.x`
- Root Directory: repository root

## Required Environment Variables

```txt
NEXT_PUBLIC_SITE_URL=https://your-production-domain.com
LEAD_WEBHOOK_URL=
```

`LEAD_WEBHOOK_URL` is optional until a CRM/email automation webhook is connected.

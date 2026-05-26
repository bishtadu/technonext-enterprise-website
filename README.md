# Technonext Enterprise Website

Premium enterprise-grade website for **Technonext Technologies Pvt Ltd**, repositioned around logistics technology, freight solutions, AI, and scalable enterprise software.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- React Hook Form
- Zod
- Lucide React
- Vercel-ready deployment

## Core Routes

- `/`
- `/about`
- `/services`
- `/logistics-solutions`
- `/software-development`
- `/freight-technology`
- `/industries`
- `/careers`
- `/blog`
- `/contact`
- `/privacy-policy`
- `/terms-and-conditions`

## Environment

```bash
NEXT_PUBLIC_SITE_URL=https://technonext.com
LEAD_WEBHOOK_URL=
```

If `LEAD_WEBHOOK_URL` is empty, the contact API validates submissions and returns success without forwarding them. Add a CRM, email automation, or webhook endpoint before production launch.

## Development

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```

## Production Notes

- Replace placeholder proof copy with approved client case studies and named testimonials.
- Confirm whether the public legal footer should use `Technonext Technologies Pvt Ltd` or `TechnoNext Software Limited`.
- Connect the lead form to CRM/email automation.
- Replace generated dashboard visuals with approved brand assets or final AI-generated imagery.

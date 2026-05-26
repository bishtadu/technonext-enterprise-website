# Editing Guide

## Brand, Navigation, Services, and Content

Edit:

```txt
lib/site-data.ts
```

This controls:

- Company name and contact details
- Navigation
- Services
- Logistics solutions
- Industries
- Case studies
- Blog posts
- Testimonials

## Homepage

Edit:

```txt
app/page.tsx
components/premium-hero.tsx
```

## Contact Form

Edit:

```txt
components/lead-form.tsx
app/api/contact/route.ts
```

Set `LEAD_WEBHOOK_URL` in Vercel to forward leads to CRM/email automation.

## Styling

Edit:

```txt
styles/globals.css
```

Core colors:

- Deep blue: `#072B5F`
- Orange: `#FF7A1A`
- Light gray: `#F5F7FA`

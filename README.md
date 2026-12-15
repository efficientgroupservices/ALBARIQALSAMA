# ALBARIQ ALSAMA TECHNICAL SERVICES CO. website

Next.js, TypeScript and plain CSS. No database, no UI library.

## Run it on your computer

Node 20.11 or newer.

```bash
npm install
npm run photos   # saves the stock photos into public/photos
npm run dev      # http://localhost:3000
```

## Put it live on DigitalOcean App Platform

Create it as a **Web Service**, not a Static Site: the forms need a running server.

| Setting | Value |
|---|---|
| Source | this GitHub repo, branch `main` |
| Build command | `npm run build` |
| Run command | `npm run start` |
| HTTP port | `3000` |
| Instances | 1 |

Add the variables from `.env.example` under Environment Variables. Set `CLIENT_IP_HEADER` to `do-connecting-ip`, mark `SMTP_PASS` and `FORM_SECRET` as encrypted, and make the `NEXT_PUBLIC_` values available at build time.

## Put it live on your own server

1. Copy `.env.example` to `.env.production` on the server and fill it in.
2. Build and start:

```bash
npm ci
npm run build
npm run start    # port 3000; keep it running with PM2 behind Nginx
```

`NEXT_PUBLIC_` values are read during the build, so rebuild after changing one.

Nginx must pass these headers, and allow CV uploads:

```nginx
client_max_body_size 6m;
location / {
  proxy_pass http://127.0.0.1:3000;
  proxy_set_header Host $host;
  proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  proxy_set_header X-Forwarded-Proto $scheme;
}
```

If Cloudflare or another proxy sits in front of Nginx, set up Nginx `real_ip` as well, so the form limit counts each visitor separately.

## Before launch

| Item | Where |
|---|---|
| Email and map link (address and hours are done) | `src/data/company.ts` |
| Confirm the phone and WhatsApp number | `src/data/company.ts` |
| Licence check: AC installation, electrical, general maintenance | `licence` in `src/data/company.ts` |
| Sectors the company can serve | `industries` in `src/data/services.ts` |
| Legal review of the three policy pages, then `legalTextReviewed = true` | `src/data/company.ts` |
| Domain, SMTP and `FORM_SECRET` | `.env.production` |
| Official logo | `src/components/Logo.tsx`, `src/app/icon.svg`, `src/app/apple-icon.png`, `public/icon-512.png`, `public/og.png` |
| Real company photos (same file names) | `public/photos` |

Details left as `null` show a "To be confirmed" label and stay out of the Google business data.
Until `NEXT_PUBLIC_SITE_URL` is set, search engines are told not to index the site.

## Optional features

- **Company documents page:** add the documents and set `documents.enabled` to `true` in `src/data/company.ts`. Until then `/company-documents` returns "not found".
- **Vacancies:** add genuine roles in `src/data/vacancies.ts`.
- **Google Analytics:** set `NEXT_PUBLIC_GA_ID`. The consent banner and the cookie policy text switch on with it.
- **Cloudflare Turnstile:** set both Turnstile keys for extra spam protection.
- **Social profiles:** add them to `company.social`.

## Where things are

```
src/app          pages, API routes, stylesheet
src/components   header, footer, forms, shared sections
src/data         company details, services, vacancies, photos
src/lib          SEO, form security, email
```

Photo sources are in `PHOTO-CREDITS.md`.

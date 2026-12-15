# ALBARIQ ALSAMA TECHNICAL SERVICES CO. website

Next.js, TypeScript and plain CSS. No database, no UI library.

## Run it on your computer

Node 20.11 or newer.

```bash
npm install
npm run photos   # saves the stock photos and makes small web copies
npm run dev      # http://localhost:3000
```

## Put it live: free static site (default)

`npm run build` writes the whole website to the `dist` folder as plain files. In this mode the contact and careers forms open WhatsApp with the details filled in, and candidates attach their CV in the chat.

DigitalOcean App Platform, as a **Static Site**:

| Setting | Value |
|---|---|
| Source | this GitHub repo, branch `main` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variable | `NEXT_PUBLIC_SITE_URL` = the final domain, with https |

Every push to `main` publishes the site again.

## Put it live: server version (email forms and CV upload)

Set `SITE_MODE=server` and the forms send email instead. This needs a running server.

On App Platform create a **Web Service**: build `npm run build`, run `npm run start`, HTTP port `3000`, 1 instance. Add the variables from `.env.example`, including `SITE_MODE=server` (also at build time) and `CLIENT_IP_HEADER=do-connecting-ip`. Mark `SMTP_PASS` and `FORM_SECRET` as encrypted.

On your own server:

1. Copy `.env.example` to `.env.production`, fill it in and set `SITE_MODE=server`.
2. Build and start:

```bash
npm ci
npm run build
npm run start    # port 3000; keep it running with PM2 behind Nginx
```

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

`NEXT_PUBLIC_` values and `SITE_MODE` are read during the build, so rebuild after changing one.

## Before launch

| Item | Where |
|---|---|
| Email and map link (address and hours are done) | `src/data/company.ts` |
| Confirm the phone and WhatsApp number | `src/data/company.ts` |
| Licence check: AC installation, electrical, general maintenance | `licence` in `src/data/company.ts` |
| Sectors the company can serve | `industries` in `src/data/services.ts` |
| Legal review of the three policy pages, then `legalTextReviewed = true` | `src/data/company.ts` |
| Domain (`NEXT_PUBLIC_SITE_URL`) | DigitalOcean settings, or `.env.production` |
| SMTP and `FORM_SECRET`, server version only | `.env.production` |
| Official logo | `src/components/Logo.tsx`, `src/app/icon.svg`, `src/app/apple-icon.png`, `public/icon-512.png`, `public/og.png` |
| Real company photos (same file names) | `public/photos` |

Details left as `null` show a "To be confirmed" label and stay out of the Google business data.
Until `NEXT_PUBLIC_SITE_URL` is set, search engines are told not to index the site.

## Optional features

- **Company documents page:** add the documents and set `documents.enabled` to `true` in `src/data/company.ts`. Until then `/company-documents` returns "not found".
- **Vacancies:** add genuine roles in `src/data/vacancies.ts`.
- **Google Analytics:** set `NEXT_PUBLIC_GA_ID`. The consent banner and the cookie policy text switch on with it.
- **Cloudflare Turnstile:** set both Turnstile keys for extra spam protection (server version only).
- **Social profiles:** add them to `company.social`.

## Where things are

```
src/app          pages, stylesheet, form handlers (route.server.ts, server version only)
src/components   header, footer, forms, shared sections
src/data         company details, services, vacancies, photos
src/lib          SEO, form security, email
```

Photo sources are in `PHOTO-CREDITS.md`.

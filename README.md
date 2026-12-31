# Ladeco IT Web

Publieke website met tarieven, pc-builder en contactformulier.

## Starten

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Omgevingsvariabelen

| Variabele | Nodig voor |
|---|---|
| `RESEND_API_KEY` | Versturen van contactberichten |
| `RESEND_FROM_EMAIL` | Afzenderadres (standaard `onboarding@resend.dev`) |
| `NEXT_PUBLIC_SITE_URL` | Optioneel, standaard `https://ladeco-it.com` |

## Structuur

- `app/(nl)` en `app/en`: Nederlandse adressen (`/about`) en Engelse adressen (`/en/about`). De inhoud staat in `components/pages`.
- `lib/pages.ts`: titel, beschrijving, hreflang en sitemapgegevens per pagina. Een nieuwe pagina voeg je hier toe en in beide app-mappen.
- `lib/serviceRates.ts`: tarieven op `/pricing`.
- `lib/consent.ts` en `components/CookieConsent.tsx`: cookiekeuze. Google laadt pas na toestemming.
- `lib/pcRequest.ts`: geeft keuzes uit de pc-builder via `sessionStorage` door aan het contactformulier.
- `app/api/contact/route.ts`: controleert en verstuurt contactberichten. De limiet per IP-adres staat in `wrangler.jsonc`.

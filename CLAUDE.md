# www.schiffer.se — instruktioner för Claude

Familjen Schiffers hemsida. Redigeras av bröderna Lasse och Thomas, oftast
genom att be dig. De är inte utvecklare: svara på svenska, utan jargong.
`REDIGERA.md` är deras manual — håll den sann om du ändrar arbetsflödet.

Next.js 15 (App Router) + Tailwind 4 + Prisma/PostgreSQL. Två delar:

1. **Publika sidor** (`/`, `/om-oss`, `/lasse`, `/film`, `/lankar`).
   **Allt innehåll står i `content/*.ts`.** En innehållsändring rör bara de
   filerna och bilder i `public/bilder/`, inte `app/`.
2. **Familjearkivet** (`/familjearkiv/*`) — privat, bakom lösenord.
   Innehållet ligger i databasen och redigeras på sidan av inloggade. Ändra
   inte arkivets innehåll via kod eller `prisma/seed.ts` (seed skriver över).

## Säkerhet — läs innan du rör arkivet eller API:t

- `middleware.ts` kräver inloggning för allt under `/familjearkiv` och
  `/api` (utom `/api/auth/*`). Fram till november 2026 kontrollerade bara
  sidorna inloggningen; alla GET under `/api` svarade vem som helst, så hela
  släktträdet och fotona låg öppna. Ny route under `/api` är privat
  automatiskt — lägg inte till undantag i `matcher` utan att fråga.
- `SESSION_SECRET` (≥ 32 tecken) och `AUTH_PASSWORD_HASH` (bcrypt) finns
  bara på servern. Saknas de i produktion är inloggningen avstängd
  (fail closed) — det finns ingen reservnyckel i koden längre.
- Uppladdade foton serveras med `Cache-Control: private`. Gör dem aldrig
  `public`: Cloudflare ligger framför och skulle cacha privata bilder.
- Namn, födelsedatum och berättelser om levande släktingar hör hemma i
  arkivet, aldrig på de publika sidorna.

## Databasen

Deployen kör `prisma db push` **utan** `--accept-data-loss`. Att byta namn
på eller ta bort ett fält i `schema.prisma` stoppar därför deployen i stället
för att tyst radera kolumnen. Sådana ändringar kräver en manuell migrering —
fråga först. Nya fält med default går bra.

## Innan du är klar

1. `npm ci` och
   `DATABASE_URL=postgresql://x:x@localhost:5432/x npx next build` — måste gå
   igenom (bygget behöver ingen riktig databas; arkivsidorna är dynamiska).
2. Kör `npx next start` och ta skärmdumpar i mobil- och datorbredd av sidorna
   du ändrat. Kontrollera att inget sticker ut i sidled (`scrollX` ska vara 0).
3. Egen gren + pull request med en svensk beskrivning av vad som syns. `main`
   deployar automatiskt (`.github/workflows/deploy-hetzner.yml`: bygger en
   Docker-image till GHCR, servern drar den).

## Gamla adresser

`next.config.ts` pekar om WordPress-adresserna (`/dj`, `/thomas`,
`/nyaschifferse`). `/lasse` finns som riktig sida. Ta inte bort dem.

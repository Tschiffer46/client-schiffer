# Familjen Schiffer — www.schiffer.se

Familjens hemsida med ett lösenordsskyddat familjearkiv. Ersätter
WordPress-sidan på One.com (november 2026).

- **Redigera:** [`REDIGERA.md`](REDIGERA.md) (för människor),
  [`CLAUDE.md`](CLAUDE.md) (för Claude).
- **Förhandsvisning:** https://schiffer.agiletransition.se
- **Live (efter flytten):** https://www.schiffer.se

## Teknik

| Del | Verktyg |
|---|---|
| Ramverk | Next.js 15 (App Router, `output: standalone`), React 19, TypeScript |
| Stil | Tailwind CSS 4 |
| Data (arkivet) | PostgreSQL via Prisma 5, container `schiffer-db` |
| Inloggning | Ett delat lösenord (bcrypt-hash) + iron-session-cookie, `middleware.ts` |
| Drift | Docker-image på GHCR → `schiffer`-tjänsten i `~/hosting/docker-compose.yml` på Hetzner, bakom Nginx Proxy Manager |
| Backup | `scripts/backup-databases.sh` i server-maintenance (nattlig dump + Storage Box) |

## Sidor

| Adress | Fil | Innehåll från |
|---|---|---|
| `/` | `app/page.tsx` | `content/startsidan.ts`, `content/bilder.ts`, `content/familjen.ts` |
| `/om-oss` | `app/om-oss/page.tsx` | `content/familjen.ts` |
| `/lasse` | `app/lasse/page.tsx` | `content/lasse.ts` (gamla `/lasse` + `/dj`) |
| `/film` | `app/film/page.tsx` | `content/filmer.ts` |
| `/lankar` | `app/lankar/page.tsx` | `content/lankar.ts` |
| `/familjearkiv/*` | `app/familjearkiv/` | databasen |

## Utveckling

```bash
npm ci
cp .env.example .env    # om den finns; annars se nedan
npm run dev             # http://localhost:3000
```

Miljövariabler: `DATABASE_URL`, `SESSION_SECRET` (≥ 32 tecken),
`AUTH_PASSWORD_HASH` (bcrypt). Utan databas fungerar de publika sidorna;
arkivet ger fel.

## Deploy

Push till `main` → `.github/workflows/deploy-hetzner.yml`: bygger imagen,
pushar till `ghcr.io/tschiffer46/client-schiffer:latest`, SSH:ar till
servern, `docker compose up -d schiffer`, och `prisma db push` (utan
`--accept-data-loss`, se `CLAUDE.md`).
Secrets: `SERVER_HOST`, `SERVER_USER`, `SERVER_SSH_KEY`.

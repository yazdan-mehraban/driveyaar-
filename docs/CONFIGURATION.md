# Configuration requirements

Copy `.env.example` to `.env` for local development. **Never commit `.env`.**

| Variable | Required | Purpose |
|----------|----------|---------|
| `DATABASE_URL` | Phase 2+ | PostgreSQL connection for Prisma |
| `NEXT_PUBLIC_SITE_URL` | Production | Canonical URLs, sitemap, OG |
| `NEXT_PUBLIC_SHOW_DEMO_DATA` | Optional | `true` shows labelled demo instructors on homepage |
| `NEXT_PUBLIC_MAP_PROVIDER` | Optional | Map integration (`none` until credentials exist) |
| `NEXT_PUBLIC_MAP_API_KEY` | With map | Provider API key |
| `AUTH_SECRET` | Phase 2 | Session encryption for NextAuth |
| `AUTH_URL` | Phase 2 | Auth callback base URL |
| Payment / SMS vars | Phase 4 / 2 | Documented in `.env.example`, not invented |

## Integrations status

| Integration | Status |
|-------------|--------|
| PostgreSQL | Schema ready; Prisma 7 driver adapter + client singleton in Phase 2 |
| Map (Neshan / Map.ir / other) | Boundary in `src/lib/location/map-provider.ts` |
| Payment gateway | Not configured — bookings stay `PAYMENT_PENDING` until verified callback |
| SMS OTP | Not configured |
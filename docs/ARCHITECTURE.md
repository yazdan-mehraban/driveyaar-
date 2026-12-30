# DriveYaar Architecture

## Stack

- **Next.js 15** (App Router, React 19, TypeScript)
- **Tailwind CSS** — design tokens in `tailwind.config.ts` and `globals.css`
- **PostgreSQL + Prisma 7** — domain schema in `prisma/schema.prisma`
- **NextAuth (v5 beta)** — dependency present; routes wired in Phase 2
- **Vitest** — unit tests for commission, booking transitions, availability

## Repository state

This repo started as an empty git project (README only). There is no legacy DrDrive code or prior deployment configuration.

## Domain modules (planned)

| Module | Location | Phase |
|--------|----------|-------|
| Auth | `src/app/api/auth`, NextAuth | 2 |
| Users / profiles | Prisma `User`, `CustomerProfile` | 2 |
| Instructors / verification | `InstructorProfile`, documents | 2 |
| Services | `DrivingSkill` seed + admin | 2–3 |
| Locations | `ServiceArea`, map provider boundary | 3 |
| Availability | `AvailabilitySlot`, conflict checks | 3 |
| Bookings | `Booking`, status machine in `src/lib/booking` | 3 |
| Payments | `Payment`, gateway callbacks | 4 |
| Commission | `PlatformSetting.commissionRateBps`, `calculateCommission` | 4 |
| Reviews | `Review` post-completion | 3–5 |
| Admin | separate app area | 5 |

## Business rules (implemented in lib)

- Session duration default: **60 minutes** (`DEFAULT_SESSION_MINUTES`).
- Money stored as **integer rials**; UI shows **toman** (`formatTomanFromRial`).
- Commission rate is **basis points** from `PlatformSetting`, not hardcoded in calculations (default seed 1500 = 15% for migrations).

## Localization

- Primary UI: **Persian**, `dir="rtl"`, font **Vazirmatn**.
- Brand wordmark: **DriveYaar** in Latin (`DM Sans`).

## Deployment

No deployment guide exists in this repository yet. Do not deploy without adding operator runbooks and completing Phase 2+ hardening.
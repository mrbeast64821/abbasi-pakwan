# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### Abbasi Pakwan Center Website (`artifacts/abbasi-pakwan`)
- **Type**: react-vite, frontend-only (no backend)
- **Preview Path**: `/`
- **Theme**: Premium Red and Gold
- **Fonts**: Playfair Display (serif), Lato (sans), Amiri (Urdu/Arabic)

#### Pages
- `/` — Home: Hero banner, specialties (Wedding Catering & Degi Pakwan), features, chefs, testimonials, map
- `/menu` — Digital Menu: Categorized menu (Salan, Rice, Meetha, Starters/Salad) with tab navigation
- `/services` — Services: Wedding, Funeral/Religious, All Events catering; Pakistani/BBQ/Chinese cuisines
- `/gallery` — Photo gallery with category filtering and lightbox
- `/booking` — Event booking form + contact info + WhatsApp/call options

#### Business Details
- **Name**: Abbasi Pakwan Center Kahuta
- **Tagline**: Fresh, Hygienic Pakistani Food & Professional Catering Services
- **Address**: Kallar Bypass Rd, opposite Boys High School ground, Kahuta, 47330
- **Phone/WhatsApp**: 0342-4235740
- **Timings**: Open 7 AM – 8 PM, Delivery 9 AM – 5 PM
- **Chefs**: Ustad Saleem Abbasi, Chef Ustad Muhammad Shakoor Khan

#### Features
- Floating WhatsApp button (fixed bottom-right)
- Responsive navbar with mobile hamburger menu
- Google Maps iframe embedded in Home and Booking pages
- Scroll-to-top animation on hero, gallery lightbox

# Veritas Logistics — Full-Stack Delivery Tracking Platform

## Overview
A modern, real-time delivery tracking system inspired by DHL and FedEx, built with React + Express + PostgreSQL.

## Architecture

### Tech Stack
- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Framer Motion, TanStack Query, Wouter routing
- **Backend**: Node.js, Express 5, TypeScript
- **Database**: PostgreSQL via Drizzle ORM
- **UI Components**: shadcn/ui

### Deployment Targets
- **Frontend**: Vercel (Vite build output at `dist/public`)
- **Backend**: Render (Express server)
- **Database**: Supabase (PostgreSQL — plug in `DATABASE_URL` env var)

## Key Files

| File | Purpose |
|------|---------|
| `shared/schema.ts` | Drizzle ORM schema — users, shipments, tracking_events |
| `server/db.ts` | Drizzle + pg pool connection |
| `server/storage.ts` | `IStorage` interface + `DrizzleStorage` implementation |
| `server/routes.ts` | All `/api/*` Express routes |
| `client/src/lib/api.ts` | TanStack Query hooks for all API calls |
| `client/src/pages/Home.tsx` | Landing page with tracking input |
| `client/src/pages/TrackingDetail.tsx` | Real-time shipment tracking view |
| `client/src/pages/Dashboard.tsx` | User shipment dashboard |
| `client/src/pages/NewShipment.tsx` | 3-step shipment creation form |
| `client/src/pages/Locations.tsx` | Drop-off location finder |
| `client/src/pages/Settings.tsx` | User account settings |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/shipments` | List all shipments |
| GET | `/api/shipments/track/:trackingNumber` | Track by number |
| GET | `/api/shipments/:id` | Get by ID |
| POST | `/api/shipments` | Create shipment |
| PATCH | `/api/shipments/:id/status` | Update status |
| POST | `/api/shipments/:id/events` | Add tracking event |

## Database Schema

### `shipments`
Core shipment record with origin, destination, recipient, service tier, driver info, and ETA.

### `tracking_events`
Timeline events linked to a shipment — each event has a status, location, description, and timestamp.

### `users`
Basic user accounts with username + hashed password.

## Environment Variables Required

```
DATABASE_URL=<postgres connection string>
```

## Running Locally

```bash
npm run dev        # Start Express + Vite dev server on :5000
npm run db:push    # Push Drizzle schema changes to DB
npm run build      # Build for production
npm start          # Serve production build
```

## Demo Tracking Numbers
- `VT-84729105` — Out for Delivery with driver & ETA
- `VT-11223344` — In Transit (no driver assigned yet)

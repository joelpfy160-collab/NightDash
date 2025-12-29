# NightDash

## Overview

NightDash is a personal dashboard application built with a React frontend and Express backend. It provides widgets for time/calendar display, alarms, stock watchlist, calendar events, and news bookmarks. The application uses a dark "Nightly" theme by default and is designed for single-user productivity tracking.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state and caching
- **Styling**: Tailwind CSS with CSS variables for theming
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Build Tool**: Vite with React plugin and custom Replit plugins for development

The frontend lives in `client/src/` with a single-page app structure. Components use a centralized design system with consistent styling through the `cn()` utility that merges Tailwind classes.

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` contains all database tables and Zod validation schemas
- **API Pattern**: RESTful endpoints defined in `server/routes.ts` with route definitions in `shared/routes.ts`

The backend serves the API and static files. In development, Vite middleware handles the frontend with hot module replacement.

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Design**: Four main entities - alarms, stocks, calendar events, and news bookmarks
- **Validation**: Zod schemas generated from Drizzle schemas using drizzle-zod
- **Storage Pattern**: `server/storage.ts` provides a database abstraction layer implementing `IStorage` interface

### Build System
- **Development**: `tsx` runs TypeScript directly with Vite dev server
- **Production**: Custom build script using esbuild for server bundling and Vite for client
- **Output**: Server bundles to `dist/index.cjs`, client to `dist/public/`

### Path Aliases
- `@/` → `client/src/`
- `@shared/` → `shared/`
- `@assets/` → `attached_assets/`

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **Drizzle Kit**: Schema migrations with `npm run db:push`

### UI Libraries
- **Radix UI**: Headless component primitives for accessibility
- **Lucide React**: Icon library
- **Recharts**: Data visualization for dashboard widgets
- **date-fns**: Date formatting and manipulation
- **Embla Carousel**: Carousel component functionality

### Development Tools
- **Replit Plugins**: Runtime error overlay, cartographer, and dev banner for Replit environment
- **PostCSS/Autoprefixer**: CSS processing for Tailwind
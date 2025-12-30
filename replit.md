# NightDash

## Overview

NightDash is a professional standby mode/kiosk-style news dashboard featuring: large real-time clock with 30-day calendar, detailed weather information with radar, 10-day forecast, stock watchlist with market indices, news headlines, calendar events, and alarms. Designed for continuous display with dark theme.

## User Preferences

- Preferred communication style: Simple, everyday language.
- Design: Blue primary color for time and calendar highlights, orange for titles and blinking colon
- Time display: Bold, large, blue with orange blinking colon
- Titles: Bold and orange across all cards
- 6 market indices displayed horizontally in Watchlist (DJI, SPX, IXIC, RUT, VIX, TNX)
- Dotted leader lines between stock symbols and prices
- Descriptive weather conditions (2+ words) in forecast
- Radar: Centered with sweep arm attached to center dot, fills the card

## Recent Changes (December 30, 2025)

- Added stock portfolio management with shares tracking
- Stocks tab in Settings now has add/delete functionality like alarms
- Portfolio value (shares * price) displayed in Markets card for owned stocks
- Stock watchlist is now user-managed (dynamic from database, not hardcoded)
- Made time display blue to match calendar highlight
- Made all card titles orange with icons
- Added blinking orange colon in time display
- Improved weather card alignment for humidity/pressure values
- Redesigned radar to fill card with centered sweep animation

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
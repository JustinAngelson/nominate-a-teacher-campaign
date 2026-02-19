# Nominate a Teacher Campaign

## Overview

This is a community campaign landing page for "Nominate a Teacher" hosted by Tidy Transformations, a professional organizing company. The application allows community members to vote for nominated teachers to win a Tower Garden bundle (valued at $1,335). The page is a single-page marketing site with a voting contest UI that displays nominee cards with real-time vote counts, per-teacher social share buttons, and a "Leading" badge for the top-voted teacher. Data is stored in PostgreSQL.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS with custom brand colors matching Tidy Transformations' website
- **UI Components**: shadcn/ui component library (New York style) with Radix UI primitives
- **Forms**: React Hook Form with Zod validation
- **Animations**: Framer Motion for scroll animations and reveal effects
- **State Management**: TanStack React Query for server state
- **Fonts**: DM Sans (body) and Outfit (display)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful endpoints defined in `shared/routes.ts` with Zod schemas for type-safe request/response validation
- **Build Tool**: Vite for frontend, esbuild for server bundling

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: `shared/schema.ts` - defines the nominations table
- **Migrations**: Drizzle Kit with `db:push` command for schema updates

### Project Structure
```
client/          # React frontend
  src/
    components/ui/  # shadcn/ui components
    pages/          # Route pages
    hooks/          # Custom React hooks
    lib/            # Utilities
server/          # Express backend
  index.ts       # Server entry point
  routes.ts      # API route handlers
  storage.ts     # Database operations
  db.ts          # Database connection
shared/          # Shared between client/server
  schema.ts      # Drizzle database schema
  routes.ts      # API route definitions with Zod schemas
```

### Key Design Decisions

1. **Shared Route Definitions**: API routes are defined once in `shared/routes.ts` with Zod schemas, ensuring type safety across frontend and backend.

2. **Component Library**: Uses shadcn/ui for consistent, accessible UI components that can be customized to match brand styling.

3. **Validation Strategy**: Zod schemas are used both client-side (form validation) and server-side (request validation) for consistent data validation.

4. **Single-Page Application**: The campaign is a single landing page with smooth scroll navigation, optimized for conversion.

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries and schema management

### Third-Party Services
- **SendGrid**: Email notifications for nomination submissions (API key stored in SENDGRID_API_KEY secret)
- **Tidy Transformations**: Brand reference website (https://www.tidytransformationsva.com)

### Key NPM Packages
- `@tanstack/react-query`: Server state management
- `drizzle-orm` / `drizzle-zod`: Database ORM and schema validation
- `framer-motion`: Animations
- `react-hook-form` / `@hookform/resolvers`: Form handling
- `zod`: Schema validation
- `wouter`: Client-side routing
- `lucide-react` / `react-icons`: Icon libraries
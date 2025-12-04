# LaundryPro - Laundry Management System

## Overview

LaundryPro is a professional laundry management system designed for tracking orders, customers, services, and staff operations. The application provides a modern business interface for managing daily laundry operations with support for multiple languages (English, Arabic, Urdu) and RTL layouts.

The system is built as a full-stack web application with a focus on efficiency, clear data visualization, and role-appropriate workflows for different user types (admin, manager, staff, customer).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side navigation
- **State Management**: TanStack React Query (v5) for server state
- **UI Framework**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system

**Design System**:
- Modern business application aesthetic inspired by Linear, Stripe Dashboard, and Notion
- Typography: Inter font family via Google Fonts
- Spacing primitives: Tailwind units (2, 4, 6, 8, 12, 16)
- Color system: CSS custom properties for theming (light/dark mode support)
- Component variants using class-variance-authority

**Key UI Patterns**:
- Sidebar navigation with collapsible menu
- Data tables for orders, customers, and staff
- Modal dialogs for creating/editing entities
- Metric cards with trend indicators
- Status badges with semantic colors
- Multi-language support with RTL layout handling

**Internationalization**:
- Custom i18n implementation via React Context
- Supported languages: English, Arabic, Urdu
- RTL layout support with directional CSS utilities
- Language-specific typography and spacing adjustments

### Backend Architecture

**Runtime**: Node.js with Express.js
- **Build System**: Vite for frontend, esbuild for server bundling
- **Development**: tsx for TypeScript execution
- **Type Safety**: Shared TypeScript schemas between client and server

**Server Structure**:
- `server/index.ts`: Express application setup with middleware
- `server/routes.ts`: API route registration (currently minimal, ready for expansion)
- `server/storage.ts`: Data access layer with in-memory implementation
- `server/db.ts`: Database connection configuration
- `server/static.ts`: Static file serving for production

**API Design**:
- RESTful endpoints prefixed with `/api`
- JSON request/response format
- Credential-based sessions
- Request logging middleware with timing

### Data Storage Solutions

**Database**: PostgreSQL via Neon serverless
- **ORM**: Drizzle ORM with TypeScript schema definitions
- **Connection**: @neondatabase/serverless with WebSocket support
- **Migrations**: drizzle-kit for schema migrations

**Schema Structure** (from `shared/schema.ts`):
- Users table with UUID primary keys
- Schema validation using drizzle-zod integration
- Type inference for insert/select operations

**Current Storage Layer**:
- In-memory implementation (`MemStorage`) for development
- Interface-based design (`IStorage`) for easy database integration
- Mock data throughout the application for UI development

### Authentication and Authorization

**Planned Authentication**:
- Session-based authentication using express-session
- PostgreSQL session store via connect-pg-simple
- User roles: admin, manager, staff, customer
- Password hashing capabilities (dependencies present)

**Current State**:
- Authentication infrastructure dependencies installed
- User schema defined in database
- Routes and storage interface ready for auth implementation
- No active authentication currently implemented

### Build and Deployment

**Development**:
- Vite dev server with HMR
- Middleware mode integration with Express
- Source maps for debugging
- Auto-reloading for template changes

**Production**:
- Client build: Vite builds to `dist/public`
- Server build: esbuild bundles to `dist/index.cjs`
- Dependency bundling: Selected dependencies bundled to reduce cold start time
- Static serving: Express serves built client files

**Build Configuration**:
- TypeScript compilation without emit (type checking only)
- Module resolution: bundler mode with path aliases
- Incremental builds with build info cache

## External Dependencies

### Third-Party UI Libraries

- **Radix UI**: Headless component primitives for accessible UI
  - Dialog, Dropdown, Popover, Select, Toast, Tooltip, etc.
  - All styled via Tailwind with custom design tokens
- **Recharts**: Charting library for revenue visualization
- **Lucide React**: Icon library for UI elements
- **React Hook Form**: Form state management with @hookform/resolvers
- **date-fns**: Date formatting and manipulation

### Database and ORM

- **@neondatabase/serverless**: PostgreSQL database connection
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect
- **drizzle-zod**: Schema validation integration
- **ws**: WebSocket library for database connections

### Development Tools

- **Replit Plugins**: Runtime error overlay, cartographer, dev banner
- **Vite**: Frontend build tool and dev server
- **esbuild**: Fast JavaScript bundler for server
- **tsx**: TypeScript execution for development

### Utilities

- **wouter**: Lightweight client-side router
- **clsx** + **tailwind-merge**: Conditional class name utilities
- **class-variance-authority**: Component variant management
- **zod**: Runtime type validation
- **nanoid**: Unique ID generation

### Notable Absent Integrations

Based on dependencies, these services are available but not yet configured:
- **Stripe**: Payment processing
- **Nodemailer**: Email notifications
- **OpenAI/Google AI**: AI capabilities
- **Passport**: Authentication strategies
- **Multer**: File upload handling
- **XLSX**: Excel export functionality
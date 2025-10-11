# BumbleBee CeeS Trading Robot

## Overview

BumbleBee CeeS is a single-page marketing website for an automated trading bot service. The application showcases two trading bot products (Mobile Bot and Laptop Bot) with a futuristic, fintech-inspired design featuring a dark theme with gold/yellow accents. The site includes hero section, product showcase, features, how-it-works guide, client testimonials, and footer with contact information.

**Tech Stack**: React + TypeScript frontend with Express backend, using Vite for build tooling and Tailwind CSS with shadcn/ui components for styling.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and dev server, configured for optimal HMR and production builds
- Client-side routing using Wouter for lightweight navigation
- Single-page application (SPA) architecture with vertical scroll sections

**UI Component Library**
- shadcn/ui component system (Radix UI primitives) for accessible, customizable components
- Tailwind CSS for utility-first styling with custom design tokens
- Component configuration in `components.json` using "new-york" style
- Custom theming with HSL color variables for dark mode design

**Design System**
- Dark-first design with pure black background (#000000)
- Primary gold (45 100% 50%) and accent yellow (55 100% 60%) color scheme
- Typography using Rajdhani/Exo 2 for headings, Space Grotesk for body text
- Responsive layout with max-w-7xl container and consistent spacing (py-20 to py-32)
- Futuristic aesthetic inspired by fintech platforms (Robinhood, Binance) and cyberpunk visuals

**State Management**
- TanStack Query (React Query) for server state management
- Custom query client configuration with infinite stale time and disabled refetching
- Toast notifications via shadcn/ui toast system
- Tooltip provider for enhanced UX

**Page Structure**
- Home page composed of section components: Hero, ProductShowcase, Features, HowItWorks, Testimonials, Footer
- 404 Not Found page for unmatched routes
- All sections designed for smooth scroll navigation with anchor links

### Backend Architecture

**Server Framework**
- Express.js server with TypeScript
- Middleware for JSON/URL-encoded request parsing
- Custom request logging middleware for API routes with response capture
- Centralized error handling middleware

**Development Setup**
- Vite integration in development mode for HMR and asset serving
- Separate static file serving in production
- Custom logging utility with timestamp formatting
- Hot module replacement support via Vite middleware

**API Structure**
- Routes defined in `/api` prefix convention
- Storage abstraction layer with interface-based design (IStorage)
- In-memory storage implementation (MemStorage) for user management
- Designed for easy migration to persistent database storage

### Data Storage

**Current Implementation**
- In-memory storage using Map data structure for rapid prototyping
- User schema with id (UUID), username, and password fields
- CRUD operations abstracted through IStorage interface

**Database Schema (Configured but not actively used)**
- Drizzle ORM configured for PostgreSQL with Neon serverless driver
- Users table schema defined with UUID primary key, unique username, and password fields
- Drizzle Kit configured for schema migrations in `/migrations` directory
- Connection via DATABASE_URL environment variable

**Schema Validation**
- Drizzle-Zod integration for runtime schema validation
- Type-safe insert schemas using Zod inference

### External Dependencies

**UI & Styling**
- Radix UI primitives (@radix-ui/*) for 20+ accessible component primitives
- Tailwind CSS with PostCSS for utility-first styling
- class-variance-authority (CVA) for variant-based component styling
- clsx + tailwind-merge for conditional class name handling
- Lucide React for icon system

**State & Data Fetching**
- @tanstack/react-query for server state management
- React Hook Form with @hookform/resolvers for form handling

**Database & ORM**
- Drizzle ORM (0.39.1) for type-safe database queries
- @neondatabase/serverless for serverless PostgreSQL connections
- drizzle-kit for schema migrations
- connect-pg-simple for potential session storage

**Development Tools**
- tsx for TypeScript execution in development
- esbuild for production server bundling
- Vite plugins: runtime error overlay, cartographer (Replit), dev banner (Replit)

**Routing & Utilities**
- Wouter for client-side routing
- date-fns for date manipulation
- nanoid for ID generation
- embla-carousel-react for carousel functionality

**Form & Validation**
- React Hook Form for form state management
- Zod for schema validation (integrated via drizzle-zod)

**External Services**
- WhatsApp Business integration (27792620133) for customer support/contact
- Telegram integration (@MASSrsik8xur9AM) for community
- Instagram integration (@bumblebee_cee_s) for bot execution demos
- Static assets served from `/attached_assets` directory for testimonial images
## Overview

The Morris Mbetsa Innovation Training Program is an educational platform designed to empower young innovators (ages 8-18) through hands-on learning experiences. The program teaches students to identify real-world problems, design creative solutions, build functional prototypes, and package products for market. The platform features global mentorship connections, structured learning pathways across different age groups, and comprehensive registration capabilities. This is a full-stack web application built with React and Express.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:** React 18 with TypeScript, Wouter for routing, TanStack Query for server state, Tailwind CSS with a custom design system, Radix UI primitives with shadcn/ui, and Framer Motion for animations.

**Design System:** Uses a custom design system documented in `design_guidelines.md` with a reference-based approach. It includes a defined color palette (Deep Innovation Blue, Fresh Tech Green, Bright Orange, Soft Purple), Inter/Poppins typography, a component library following an 8px grid system, and light/dark theme support.

**Core Features:**
- **Mobile-first responsive design** with a clean mobile header.
- **Dynamic Registration Flow:** Unified smart routing handles student registrations (ages 8-17) with parent-child forms, individual registrations (18+) with technical background fields, and separate mentor registration forms. Forms adapt based on URL parameters and use React Hook Form, Zod, and TanStack mutations.
- **Authentication System:** Email/password login with bcrypt hashing, session management via `express-session` and PostgreSQL, and role-based access control (admin, student, mentor). All users are created by admins.
- **Role-based Portals:** Admin dashboard to view all registrations and subscriptions, with placeholder UIs for student and mentor portals.
- **Newsletter Subscription System:** Footer-based subscription form with database persistence and admin viewing capabilities.
- **Legal Pages:** Comprehensive Privacy Policy, Terms of Service, and Refund Policy pages accessible via the footer.

### Backend Architecture

**Technology Stack:** Node.js with Express.js, TypeScript with ES modules, Drizzle ORM, and esbuild for production builds.

**Server Structure:** Express server with custom routing, a storage abstraction layer, bcrypt for authentication, `express-session` for session management, and role-based middleware (`isAuthenticated`, `isAdmin`, `isStudent`, `isMentor`).

**Storage Layer Design:** Interface-based `IStorage` abstraction implemented with PostgreSQL via Drizzle ORM for type-safe database operations.

**API Structure:** All routes are prefixed with `/api`.
- **Authentication:** Login, logout, get current user, and admin-only user creation.
- **Registrations:** Endpoints for creating student and mentor registrations, and admin endpoints for viewing all registrations.
- **Newsletter:** Public endpoint for subscription and admin endpoint for viewing subscribers.
- Uses RESTful conventions, JSON format, Zod validation, and session-based authentication.

### Data Storage

**Database Configuration:** PostgreSQL via Drizzle ORM, connected through Neon Serverless PostgreSQL. Schema defined in `shared/schema.ts` with migrations.

**Current Schema:**
- `users`: Stores user details (email, password, roles).
- `sessions`: Stores session data for persistent login.
- `registrations`: Stores student registration details.
- `mentor_registrations`: Stores mentor registration details.
- `solution_builders_registrations`: Stores 18+ innovator registration details.
- `newsletter_subscriptions`: Stores newsletter subscriber emails.
- All schemas use Zod validation and TypeScript inference.

## External Dependencies

**Database:**
- **Neon Serverless PostgreSQL:** Cloud PostgreSQL for data storage.
- **Drizzle ORM:** Type-safe SQL query builder.

**UI Component Libraries:**
- **Radix UI:** Headless UI primitives.
- **shadcn/ui:** Pre-built accessible components.
- **Lucide React:** Icon library.

**Form Management:**
- **React Hook Form:** Form state management.
- **Zod:** Schema validation.

**Utilities:**
- **TanStack Query:** Server state management.
- **class-variance-authority, clsx, tailwind-merge:** Styling utilities.
- **date-fns:** Date manipulation.

**Development Tools:**
- **Vite:** Development server.
- **TypeScript:** Type safety.
- **PostCSS & Autoprefixer:** CSS processing.

**Assets:**
- Custom logo images and generated images for mentors and process visualization.
- Google Fonts (Inter, Poppins, etc.).
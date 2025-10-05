# Morris Mbetsa Innovation Training Program

## Overview

The Morris Mbetsa Innovation Training Program is an educational platform designed to empower young innovators (ages 8-18) through hands-on learning experiences. The program teaches students to identify real-world problems, design creative solutions, build functional prototypes, and package products for market. The platform features global mentorship connections, structured learning pathways across different age groups, and comprehensive registration capabilities.

This is a full-stack web application built with React and Express, featuring a modern educational landing page with program information, mentor showcases, and student registration flows.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework:** React 18 with TypeScript
- **Routing:** Wouter (lightweight client-side routing)
- **State Management:** TanStack Query (React Query) for server state
- **Styling:** Tailwind CSS with custom design system
- **UI Components:** Radix UI primitives with shadcn/ui component library
- **Animations:** Framer Motion for interactive elements

**Design System:**
The application uses a custom design system documented in `design_guidelines.md` with:
- Reference-based approach inspired by Coursera and modern tech platforms
- Color palette: Deep Innovation Blue, Fresh Tech Green, with Bright Orange and Soft Purple accents
- Typography: Inter/Poppins fonts with consistent weight hierarchy
- Component library: Cards, buttons, forms, badges following 8px grid system
- Theme support: Light and dark modes with CSS custom properties

**Component Structure:**
- Page components in `client/src/pages/` (Home, Register, NotFound)
- Reusable components in `client/src/components/`:
  - **Header**: Clean mobile-first navigation with simplified logo display and hamburger menu
  - **HeroSection**: Carousel-based hero with centered text overlay optimized for mobile
  - **QuickLinks**: Icon-based quick navigation section (new component added Oct 2025)
  - **InnovationProcess**: 4-step methodology visualization
  - **AboutSection**: Kingston University-inspired about section with split hero, program description, and features grid (integrated into home page Oct 2025)
  - **MentorSection**: Global mentor showcase
  - **RegistrationSection**: Pricing tier cards with "Register Now" CTAs
  - **Footer**: Comprehensive footer with newsletter subscription
- UI primitives in `client/src/components/ui/` (shadcn/ui components)
- Theme management through ThemeProvider component

**Key Features:**
- **Mobile-first responsive design** inspired by clean university layouts
- **Clean mobile header** with simplified logo and hamburger menu navigation
- **Hero section** with image carousel (4-second auto-rotation) and centered text overlay on mobile
- **Quick navigation links** with icon-based sections (Innovation Process, Programs, Mentors, Get Started)
- **Innovation process** visualization with 4-step methodology
- **About section** with Kingston University-inspired layout (split hero, program description, features grid) positioned after innovation process
- **Global mentor showcase** with profiles and specializations
- **Registration flow** with two-page system:
  - Pricing tier cards (Young Innovators 8-12, Teen Builders 13-16, Future Leaders 17-18) with orange "Register Now" buttons
  - Dedicated registration page with pre-filled program selection
  - **Multi-child registration** support with add/remove functionality using React Hook Form's useFieldArray
  - Form validation using React Hook Form and Zod
  - TanStack mutation for API submission
  - Toast notifications for success/error feedback
- Newsletter subscription functionality
- Social media integration
- Hash-based navigation for smooth scrolling between sections

### Backend Architecture

**Technology Stack:**
- **Runtime:** Node.js with Express.js
- **Language:** TypeScript with ES modules
- **Database ORM:** Drizzle ORM
- **Build Tool:** esbuild for production builds
- **Development:** tsx for TypeScript execution

**Server Structure:**
- Express server with custom routing in `server/routes.ts`
- Storage abstraction layer in `server/storage.ts` (currently in-memory implementation)
- Request/response logging middleware
- Error handling middleware
- Development-only Vite integration for HMR

**Storage Layer Design:**
The application uses an interface-based storage abstraction (`IStorage`) that currently implements an in-memory storage solution (`MemStorage`). This design allows for easy migration to database-backed storage without changing business logic.

**Current Implementation:**
- In-memory Map-based storage for users and registrations
- User CRUD operations: getUser, getUserByUsername, createUser
- Registration CRUD operations: createRegistration, getRegistration, getAllRegistrations
- UUID generation for entity IDs

**API Structure:**
- All routes prefixed with `/api`
- Registration endpoints:
  - POST `/api/registrations` - Create new registration
  - GET `/api/registrations` - Fetch all registrations
  - GET `/api/registrations/:id` - Fetch single registration
- RESTful conventions
- JSON request/response format
- Zod validation on all POST requests
- Session-based authentication pattern (infrastructure present)

### Data Storage

**Database Configuration:**
- **ORM:** Drizzle ORM configured for PostgreSQL
- **Connection:** Neon serverless PostgreSQL with WebSocket support
- **Schema Location:** `shared/schema.ts`
- **Migrations:** Output to `./migrations` directory

**Current Schema:**
- **users table:** id (UUID), username (unique), password
- **registrations table:** id (UUID), program, parentName, email, phone (optional), children (JSONB array of: name, age, interests (optional), experience (optional))
- Zod validation schemas using drizzle-zod integration
- Type-safe insertions with TypeScript inference
- Child type defined separately for reusable validation across the schema

**Note:** The application is configured for PostgreSQL but currently uses in-memory storage. Database integration is ready but not yet implemented in the storage layer.

### External Dependencies

**Database:**
- **Neon Serverless PostgreSQL:** Cloud PostgreSQL with serverless architecture, WebSocket connections for edge environments
- **Drizzle ORM:** Type-safe SQL query builder and migrations

**UI Component Libraries:**
- **Radix UI:** Headless UI primitives (accordion, dialog, dropdown, select, tabs, toast, tooltip, etc.)
- **shadcn/ui:** Pre-built accessible components using Radix UI
- **Lucide React:** Icon library

**Form Management:**
- **React Hook Form:** Form state management
- **Zod:** Schema validation for forms and data

**Utilities:**
- **TanStack Query:** Server state management, caching, and synchronization
- **class-variance-authority:** Utility for creating variant-based component APIs
- **clsx & tailwind-merge:** Conditional className utilities
- **date-fns:** Date manipulation and formatting

**Development Tools:**
- **Vite:** Development server with HMR
- **TypeScript:** Type safety across the stack
- **PostCSS & Autoprefixer:** CSS processing
- **Replit integration:** Development environment enhancements

**Third-Party Services (Future Integration):**
- Email service for newsletter subscriptions (infrastructure in place)
- Social media platforms (Facebook, Twitter, Instagram, LinkedIn) - links prepared in UI
- Student portal authentication system (referenced in Header component)

**Assets:**
- Custom logo images stored in `attached_assets/`
- Generated images for mentors and process visualization
- Google Fonts: Inter, Poppins, DM Sans, Fira Code, Geist Mono, Architects Daughter
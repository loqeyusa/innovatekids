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
- Page components in `client/src/pages/`:
  - **Home**: Main landing page with hero, features, and registration
  - **Login**: Email/password login page with role-based redirection (Oct 2025)
  - **Register**: Multi-child registration form (ages 8-17)
  - **SolutionBuildersRegister**: Individual registration form for 18+ innovators (Oct 2025)
  - **MentorRegister**: Mentor registration form for hands-on practitioners (added Oct 2025)
  - **AdminDashboard**: Admin-only page to view all registrations (student and mentor)
  - **StudentPortal**: Student-specific portal (placeholder UI, role-protected)
  - **MentorPortal**: Mentor-specific portal (placeholder UI, role-protected)
  - **PrivacyPolicy**: Comprehensive privacy policy page (Oct 2025)
  - **TermsOfService**: Detailed terms of service page (Oct 2025)
  - **RefundPolicy**: Complete refund policy page (Oct 2025)
  - **NotFound**: 404 error page
- Reusable components in `client/src/components/`:
  - **Header**: Clean mobile-first navigation with login/logout, role-based "My Portal" link
  - **HeroSection**: Carousel-based hero with centered text overlay optimized for mobile
  - **QuickLinks**: Icon-based quick navigation section (added Oct 2025)
  - **InnovationProcess**: 4-step methodology visualization
  - **AboutSection**: Kingston University-inspired about section with split hero, program description, and features grid (integrated into home page Oct 2025)
  - **MentorSection**: Inspiring call-to-action for mentors to join Kenya's National Hands-On Innovation Network (revamped Oct 2025)
  - **RegistrationSection**: Pricing tier cards with "Register Now" CTAs
  - **Footer**: Comprehensive footer with newsletter subscription (saves to database Oct 2025) and links to policy pages
- UI primitives in `client/src/components/ui/` (shadcn/ui components)
- Theme management through ThemeProvider component
- **useAuth hook**: Custom hook for authentication state management

**Key Features:**
- **Mobile-first responsive design** inspired by clean university layouts
- **Clean mobile header** with simplified logo and hamburger menu navigation
- **Hero section** with image carousel (4-second auto-rotation) and centered text overlay on mobile
- **Quick navigation links** with icon-based sections (Innovation Process, Programs, Mentors, Get Started)
- **Innovation process** visualization with 4-step methodology
- **About section** with Kingston University-inspired layout (split hero, program description, features grid) positioned after innovation process
- **Global mentor showcase** with profiles and specializations
- **Registration flow** with three registration types:
  - **Student registration** (ages 8-17): Pricing tier cards (Young Innovators 8-12, Teen Builders 13-16) with orange "Register Now" buttons; parent-child multi-registration with add/remove functionality
  - **Solution Builders registration** (18+): Individual registration form with technical background, about yourself, and optional current project fields; "Just here to learn" option (Oct 2025)
  - **Mentor registration**: Hands-on practitioners registration (separate flow)
  - Program cards navigate to appropriate registration pages
  - Form validation using React Hook Form and Zod
  - TanStack mutation for API submission
  - Toast notifications for success/error feedback
- **Authentication system** using email/password with bcrypt:
  - Email/password login functionality (signup removed Oct 2025)
  - Session management with PostgreSQL-backed sessions (express-session + connect-pg-simple)
  - Role-based access control (admin, student, mentor)
  - Protected routes with client and server-side guards
  - Secure password hashing with bcrypt (10 salt rounds)
  - All users must be created by admins via protected `/api/admin/create-user` endpoint (Oct 2025)
- **Role-based portals**:
  - Admin dashboard to view all registrations (student, mentor, solution builders, newsletter subscriptions)
  - Five stat cards: Total Registrations, Total Students, Solution Builders, Total Mentors, Newsletter Subscribers (Oct 2025)
  - Four tabs: Student Registrations, Solution Builders, Mentor Registrations, Newsletter Subscribers (Oct 2025)
  - Student portal (placeholder UI, ready for student features)
  - Mentor portal (placeholder UI, ready for mentor features)
  - Role-specific navigation from header "My Portal" link
- **Newsletter subscription system** (Oct 2025):
  - Email subscription form in footer with database persistence
  - TanStack Query mutation with loading states and error handling
  - Toast notifications for success/error feedback
  - Duplicate email prevention with unique constraints
  - Admin view of all newsletter subscriptions
- **Legal pages** (Oct 2025):
  - Privacy Policy with comprehensive data protection information
  - Terms of Service with program rules and user agreements
  - Refund Policy with detailed cancellation and refund conditions
  - Footer links to all policy pages using wouter routing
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
- Storage abstraction layer in `server/storage.ts` with PostgreSQL implementation
- Authentication with bcrypt password hashing and express-session
- Request/response logging middleware
- Error handling middleware
- Development-only Vite integration for HMR
- Role-based middleware: isAuthenticated, isAdmin, isStudent, isMentor

**Storage Layer Design:**
The application uses an interface-based storage abstraction (`IStorage`) implemented with PostgreSQL via Drizzle ORM (`DatabaseStorage`). This provides type-safe database operations with consistent API across the application.

**Current Implementation:**
- PostgreSQL database with Drizzle ORM
- User CRUD operations: getUser, getUserByEmail, createUser, upsertUser (Oct 2025: added getUserByEmail for login)
- Registration CRUD operations: createRegistration, getRegistration, getAllRegistrations
- Mentor registration CRUD operations: createMentorRegistration, getMentorRegistration, getAllMentorRegistrations
- Newsletter subscription operations: createNewsletterSubscription, getAllNewsletterSubscriptions (Oct 2025)
- UUID generation for entity IDs
- Password hashing with bcrypt (10 salt rounds)

**API Structure:**
- All routes prefixed with `/api`
- **Authentication endpoints:**
  - POST `/api/login` - Email/password login with role-based session creation (Oct 2025)
  - POST `/api/logout` - Logs out user and destroys session (Oct 2025)
  - GET `/api/auth/user` - Returns current user info (requires authentication)
  - POST `/api/admin/create-user` - Create users with any role (admin only, Oct 2025)
- **Registration endpoints:**
  - POST `/api/registrations` - Create new student registration (public)
  - GET `/api/registrations` - Fetch all student registrations (public, should be protected in production)
  - GET `/api/registrations/:id` - Fetch single student registration (public)
  - POST `/api/mentor-registrations` - Create new mentor registration (public)
- **Newsletter endpoints:** (Oct 2025)
  - POST `/api/newsletter-subscribe` - Subscribe email to newsletter (public)
  - GET `/api/admin/newsletter-subscriptions` - View all newsletter subscriptions (admin only)
- **Admin endpoints:**
  - GET `/api/admin/registrations` - View all student registrations (admin only, protected by isAuthenticated + isAdmin middleware)
  - GET `/api/admin/solution-builders-registrations` - View all solution builders registrations (admin only, Oct 2025)
  - GET `/api/admin/solution-builders-registrations/:id` - View single solution builders registration (admin only, Oct 2025)
  - GET `/api/admin/mentor-registrations` - View all mentor registrations (admin only, protected by isAuthenticated + isAdmin middleware)
  - GET `/api/admin/mentor-registrations/:id` - View single mentor registration (admin only)
- **Role-based middleware:**
  - `isAuthenticated` - Checks if user is logged in
  - `isAdmin` - Checks if user has admin role
  - `isStudent` - Checks if user has student role (ready for future student endpoints)
  - `isMentor` - Checks if user has mentor role (ready for future mentor endpoints)
- RESTful conventions
- JSON request/response format
- Zod validation on all POST requests
- Session-based authentication with PostgreSQL session store

### Data Storage

**Database Configuration:**
- **ORM:** Drizzle ORM configured for PostgreSQL
- **Connection:** Neon serverless PostgreSQL with WebSocket support
- **Schema Location:** `shared/schema.ts`
- **Migrations:** Output to `./migrations` directory

**Current Schema:**
- **users table:** id (UUID), email (unique), password (bcrypt hash, Oct 2025), firstName, lastName, profileImageUrl, role (admin/student/mentor, defaults to student), createdAt, updatedAt
- **sessions table:** sid (primary key), sess (JSONB), expire (timestamp) - used for session storage
- **registrations table:** id (UUID), program, parentName, email, phone (optional), country, location, children (JSONB array of: name, age, interests (optional), experience (optional)), createdAt
- **mentor_registrations table:** id (UUID), name, email, phone, country, location, expertiseArea, businessName (optional), yearsOfExperience, skills (optional), bio (optional), createdAt - for hands-on practitioners (mechanics, fabricators, repair shops, etc.) added Oct 2025; bio field added Oct 2025
- **solution_builders_registrations table:** id (UUID), name, email, phone, country, location, technicalBackground, aboutYourself, currentProject (optional), justHereToLearn, createdAt - for individual 18+ innovators (Oct 2025)
- **newsletter_subscriptions table:** id (UUID), email (unique), createdAt - for newsletter email subscriptions (Oct 2025)
- Zod validation schemas using drizzle-zod integration
- Type-safe insertions with TypeScript inference
- Child type defined separately for reusable validation across the schema

**Note:** The application is now using PostgreSQL database with full authentication support. Sessions are stored in the database for persistent login state.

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
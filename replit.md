# Russian Pension Fund Management System

## Overview

This is a full-stack web application for a Russian pension fund management system. The application provides a modern interface for managing client data and pension services, built with React on the frontend and Express.js on the backend, using PostgreSQL for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

The application follows a monorepo structure with clear separation between client and server components:

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **UI Framework**: Shadcn/ui components with Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **State Management**: TanStack Query (React Query) for server state
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite with TypeScript support

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM
- **Authentication**: JWT-based with bcrypt for password hashing
- **Session Management**: PostgreSQL session store
- **API Design**: RESTful endpoints with JSON responses

### Database Architecture
- **Database**: PostgreSQL (Neon serverless in production)
- **Schema Management**: Drizzle Kit for migrations
- **Connection**: Connection pooling via Neon serverless driver

## Key Components

### Authentication System
- JWT token-based authentication with refresh capabilities
- Admin role management for client access control
- Session persistence in localStorage
- Protected routes with role-based access control

### Client Management System
- Full CRUD operations for client records
- Advanced search and filtering capabilities
- Pagination support for large datasets
- Status management (active, inactive, pending)
- Admin-only access with proper authorization

### UI Component System
- Comprehensive design system using Shadcn/ui
- Responsive design with mobile-first approach
- Dark/light theme support via CSS custom properties
- Accessible components following WAI-ARIA guidelines

### Form Handling
- Type-safe form validation using Zod schemas
- Consistent error handling and user feedback
- Real-time validation with React Hook Form

## Data Flow

1. **Authentication Flow**:
   - User submits credentials → Server validates → JWT token issued → Client stores token → Authenticated requests include token

2. **Client Management Flow**:
   - Admin accesses clients page → Server validates admin role → Data fetched with pagination/filtering → Client displays in table → CRUD operations update server state → React Query invalidates and refetches

3. **Contact Form Flow**:
   - User submits contact form → Client validates with Zod → Server processes request → Response sent to client → User feedback displayed

## External Dependencies

### Production Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL connection
- **@tanstack/react-query**: Server state management
- **@radix-ui/***: Headless UI components
- **drizzle-orm**: Type-safe ORM
- **wouter**: Lightweight routing
- **react-hook-form**: Form management
- **zod**: Schema validation
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT token management
- **swiper**: Image carousel functionality

### Development Dependencies
- **vite**: Build tool and dev server
- **tsx**: TypeScript execution
- **esbuild**: Production bundling
- **tailwindcss**: Utility-first CSS framework
- **@replit/vite-plugin-***: Replit-specific development tools

## Deployment Strategy

### Development Environment
- **Local Development**: Vite dev server with hot module replacement
- **Database**: Neon PostgreSQL with connection pooling
- **Environment**: Replit with automatic deployments

### Production Build Process
1. Frontend build: Vite compiles React app to static assets
2. Backend build: esbuild bundles Node.js server with external dependencies
3. Static files served from Express server
4. Database migrations applied via Drizzle Kit

### Environment Configuration
- **Database**: PostgreSQL connection via DATABASE_URL environment variable
- **Authentication**: JWT_SECRET for token signing
- **Session**: PostgreSQL session storage for scalability

### Scaling Considerations
- Connection pooling for database efficiency
- Serverless database architecture for automatic scaling
- Static asset optimization through Vite
- JWT tokens reduce server-side session storage needs

The application is designed for a Russian pension fund context, with Russian language interface and compliance with local data handling requirements. The architecture supports both development and production environments with proper separation of concerns and type safety throughout the stack.
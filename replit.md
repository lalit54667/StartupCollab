# Overview

StartupConnect is an AI-powered platform designed for the Indian startup ecosystem that connects entrepreneurs, investors, and mentors. The application facilitates startup idea sharing, AI-based matching between stakeholders, mentorship sessions, and investment opportunities. It features role-based dashboards, a gamification system with points and badges, and comprehensive user profiles tailored to each user type's needs.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend is built as a React Single Page Application (SPA) using TypeScript and modern React patterns:

- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing with role-based dashboard routing
- **State Management**: React Context API for authentication state and TanStack Query for server state management
- **UI Framework**: Tailwind CSS with shadcn/ui components for consistent, accessible design system
- **Build Tool**: Vite for fast development and optimized production builds
- **Component Architecture**: Modular component structure with separate dashboard views for entrepreneurs, investors, and mentors

## Backend Architecture

The backend follows a RESTful API design using Node.js and Express:

- **Runtime**: Node.js with Express.js framework for HTTP server functionality
- **API Design**: RESTful endpoints organized by feature domains (auth, profiles, startups, matches)
- **Request Handling**: Express middleware for JSON parsing, logging, and error handling
- **Development Setup**: Hot reload capabilities with Vite integration for development mode
- **Storage Layer**: Abstracted storage interface allowing for different implementation strategies

## Data Storage Solutions

The application uses a PostgreSQL database with Drizzle ORM:

- **Database**: PostgreSQL as the primary relational database
- **ORM**: Drizzle ORM with TypeScript integration for type-safe database operations
- **Connection**: Neon Database serverless PostgreSQL for cloud hosting
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Data Modeling**: Relational schema with tables for users, profiles, startup ideas, comments, matches, and achievements

## Authentication and Authorization

Authentication is implemented with a session-based approach:

- **Storage**: Client-side localStorage for session persistence
- **Context**: React Context API for global authentication state management
- **Protection**: Route-level protection redirecting unauthenticated users to login
- **Role-based Access**: Different dashboard experiences based on user roles (entrepreneur, investor, mentor)

## External Dependencies

### Database and ORM
- **PostgreSQL**: Primary database via Neon Database serverless platform
- **Drizzle ORM**: Type-safe database operations and query building
- **Drizzle Kit**: Database schema management and migrations

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Radix UI**: Headless UI components for accessibility and interaction
- **shadcn/ui**: Pre-built component library built on Radix UI
- **Lucide React**: Icon library for consistent iconography

### Development and Build Tools
- **Vite**: Build tool and development server with hot reload
- **TypeScript**: Type checking and enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Autoprefixer

### State Management and Data Fetching
- **TanStack Query**: Server state management, caching, and synchronization
- **React Hook Form**: Form state management and validation
- **Zod**: Runtime type validation and schema definition

### Routing and Navigation
- **Wouter**: Lightweight routing library for React applications
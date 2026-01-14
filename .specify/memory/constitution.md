<!--
Sync Impact Report:
Version: 0.0.0 → 1.0.0
- Initial constitution creation for BMD ONE STUDIO project
- Added 5 core principles tailored to React/TypeScript web application
- Added Development Workflow section
- Added Quality Standards section
- Templates requiring updates:
  ✅ plan-template.md (Constitution Check section exists, will reference these principles)
  ✅ spec-template.md (no direct references, compatible)
  ✅ tasks-template.md (no direct references, compatible)
- Follow-up TODOs: None
-->

# BMD ONE STUDIO Constitution

## Core Principles

### I. Component-First Architecture
All UI functionality MUST be implemented as reusable, self-contained React components. Components MUST be organized by feature/domain in `src/app/components/`. Each component MUST have a single, clear responsibility. Shared components MUST be placed in appropriate shared directories. Component props MUST be explicitly typed with TypeScript interfaces. Components MUST be composable and avoid deep prop drilling—use context or state management when data needs to flow through multiple levels.

**Rationale**: Component-based architecture ensures maintainability, testability, and reusability. Clear organization prevents code duplication and makes the codebase easier to navigate and extend.

### II. Type Safety (NON-NEGOTIABLE)
All code MUST be written in TypeScript with strict type checking enabled. All function parameters, return values, and data structures MUST have explicit types. Avoid `any` type—use `unknown` with type guards when types are truly dynamic. Database models MUST be defined in Prisma schema and types generated from schema. API responses and data transformations MUST be typed. Type errors MUST be resolved before code is merged.

**Rationale**: Type safety prevents runtime errors, improves developer experience with autocomplete and refactoring, and serves as living documentation. Prisma-generated types ensure database schema and application code stay in sync.

### III. Database Schema Management
All database changes MUST be managed through Prisma migrations. Schema changes MUST be defined in `prisma/schema.prisma` and applied via `npm run prisma:migrate`. Direct database modifications are FORBIDDEN. Seed data MUST be version-controlled in `prisma/seed.ts` and `prisma/seed-services.ts`. Database helper functions MUST be centralized in `src/lib/db-helpers.ts` and `src/lib/services-helpers.ts`. Prisma Client MUST be generated after schema changes via `npm run prisma:generate`.

**Rationale**: Migrations provide version control for database schema, enable rollbacks, and ensure consistency across environments. Centralized helpers prevent duplication and ensure consistent data access patterns.

### IV. Responsive Design & User Experience
All UI components MUST be responsive and work across mobile, tablet, and desktop viewports. Layout MUST use Tailwind CSS utility classes following the existing design system. Interactive elements MUST provide clear visual feedback. Navigation MUST be intuitive and accessible. Loading states and error handling MUST be implemented for all async operations. User-facing text MUST be clear and concise.

**Rationale**: Responsive design ensures the application is usable across all devices. Good UX increases user engagement and satisfaction. Consistent design patterns create a cohesive experience.

### V. Performance & Optimization
Code splitting MUST be implemented for route-based components. Images MUST be optimized and lazy-loaded when appropriate. Database queries MUST be optimized to avoid N+1 problems. Unnecessary re-renders MUST be prevented using React.memo, useMemo, and useCallback when profiling indicates need. Bundle size MUST be monitored and kept reasonable. Production builds MUST be tested before deployment.

**Rationale**: Performance directly impacts user experience and SEO. Optimized code reduces server costs and improves scalability. Performance budgets prevent technical debt accumulation.

## Development Workflow

### Code Organization
- Source code lives in `src/` directory
- Components in `src/app/components/`
- Data models and helpers in `src/lib/`
- Static data in `src/data/`
- Styles in `src/styles/`
- Prisma schema in `prisma/schema.prisma`

### Git Workflow
- Feature branches MUST be created for new features
- Commits MUST have clear, descriptive messages
- Pull requests MUST be reviewed before merging
- Main branch MUST always be deployable

### Development Environment
- Node.js version MUST match project requirements
- Dependencies MUST be installed via `npm install`
- Environment variables MUST be configured in `.env` (not committed)
- Development server started via `npm run dev`
- Prisma Client MUST be generated after schema changes

## Quality Standards

### Testing
- Critical user flows SHOULD have integration tests
- Complex business logic SHOULD have unit tests
- Database operations SHOULD be tested with test database
- Manual testing MUST be performed before deployment

### Code Quality
- Code MUST follow existing patterns and conventions
- ESLint rules MUST be followed
- Unused code and imports MUST be removed
- Comments MUST explain "why" not "what"

### Documentation
- README MUST be kept up to date
- Complex logic MUST have inline comments
- API endpoints and data structures SHOULD be documented
- Setup instructions MUST be clear and complete

## Governance

This constitution supersedes all other development practices and guidelines. All code changes MUST comply with these principles. Amendments to this constitution require:

1. Documentation of the proposed change and rationale
2. Review and approval process
3. Update to version number following semantic versioning
4. Update of affected templates and documentation
5. Communication to all contributors

**Compliance**: All pull requests and code reviews MUST verify compliance with these principles. Violations MUST be addressed before merge. Complexity additions MUST be justified in the Complexity Tracking section of implementation plans.

**Version**: 1.0.0 | **Ratified**: 2025-01-27 | **Last Amended**: 2025-01-27

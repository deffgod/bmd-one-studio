# Implementation Plan: Enhanced Works & Blog with Shop Removal

**Branch**: `001-unified-shop-booking-portfolio` | **Date**: 2025-01-27 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-unified-shop-booking-portfolio/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

This feature removes the Shop section, enhances the Works section with all portfolio items from the database, and adds images, tags, view counts, and like counters to blog articles. The implementation involves component removal, database schema updates, and UI enhancements while maintaining the unified design system (black background, yellow accents).

## Technical Context

**Language/Version**: TypeScript 5.x, React 18.3.1  
**Primary Dependencies**: React, Vite, Tailwind CSS, Prisma, PostgreSQL  
**Storage**: PostgreSQL (via Prisma), localStorage (for like tracking - client-side only)  
**Testing**: Manual testing, ESLint for code quality  
**Target Platform**: Web (desktop, tablet, mobile browsers)  
**Project Type**: Single-page web application (React SPA)  
**Performance Goals**: 
- Initial load < 3s
- Smooth 60fps animations
- Responsive interactions < 100ms
- Image lazy-loading for portfolio/blog
**Constraints**: 
- Must maintain existing design system (black background, yellow accents)
- Type safety required (no `any` types)
- Responsive design required (mobile-first)
- Backward compatibility with existing data structures
**Scale/Scope**: 
- ~50-100 portfolio items
- ~10-20 blog posts
- Single user session (no authentication required)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### I. Component-First Architecture ✅
- **Status**: PASS
- **Rationale**: All changes involve updating/removing React components (UnifiedShop removal, PortfolioGrid enhancement, BlogCard/BlogDetail updates). Components will be organized in `src/app/components/` following existing patterns.

### II. Type Safety (NON-NEGOTIABLE) ✅
- **Status**: PASS
- **Rationale**: All new components and data structures will use TypeScript with explicit types. Database models use Prisma-generated types. No `any` types will be introduced.

### III. Database Schema Management ✅
- **Status**: PASS
- **Rationale**: Database changes (adding viewCount and likeCount to Blog model) will be managed through Prisma migrations. Schema changes will be defined in `prisma/schema.prisma` and applied via migrations.

### IV. Responsive Design & User Experience ✅
- **Status**: PASS
- **Rationale**: All new components will be responsive using Tailwind CSS. Portfolio grid will use responsive layouts. Images will be optimized and lazy-loaded.

### V. Performance & Optimization ✅
- **Status**: PASS
- **Rationale**: Images will be lazy-loaded. Portfolio grid will use efficient rendering. Code splitting already implemented via Vite. No performance regressions expected.

**Overall Gate Status**: ✅ PASS - All constitution principles are satisfied.

## Project Structure

### Documentation (this feature)

```text
specs/001-unified-shop-booking-portfolio/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── components/
│   │   ├── UnifiedShop.tsx          # REMOVE: Shop component to be deleted
│   │   ├── PortfolioGrid.tsx        # UPDATE: Enhanced to show all portfolio items
│   │   ├── BlogCard.tsx             # UPDATE: Add images, tags, views, likes
│   │   ├── BlogDetail.tsx           # UPDATE: Add images, tags, views, likes with interaction
│   │   └── ...
│   └── App.tsx                       # UPDATE: Remove Shop navigation and section
├── data/
│   └── database.ts                   # REFERENCE: Static blog data (may migrate to Prisma)
├── types/
│   └── ...
├── lib/
│   └── ...
└── styles/
    └── ...

prisma/
├── schema.prisma                      # UPDATE: Add viewCount and likeCount to Blog model
└── migrations/                        # NEW: Migration for Blog model updates
```

**Structure Decision**: Single React SPA project. All components live in `src/app/components/`, data in `src/data/`, types in `src/types/`, and utilities in `src/lib/`. Database schema managed via Prisma in `prisma/` directory.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations detected. All changes comply with constitution principles.

---

## Phase 0: Research Complete ✅

**Output**: `research.md` - All research questions resolved, technology decisions documented.

## Phase 1: Design & Contracts Complete ✅

**Outputs**:
- `data-model.md` - Entity definitions, relationships, validation rules
- `contracts/component-interfaces.md` - Component props, state, behavior contracts
- `quickstart.md` - Setup instructions and verification checklist

**Next Steps**: 
- Run `/speckit.tasks` to generate implementation tasks
- Begin implementation following the contracts and data model

# Tasks: Enhanced Works & Blog with Shop Removal

**Input**: Design documents from `/specs/001-unified-shop-booking-portfolio/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 [P] Verify Prisma schema is ready for migration in prisma/schema.prisma
- [ ] T002 [P] Create localStorage utility functions for like tracking in src/lib/like-storage.ts

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T003 Update Blog model to add viewCount field in prisma/schema.prisma
- [ ] T004 Update Blog model to add likeCount field in prisma/schema.prisma
- [ ] T005 Add indexes for viewCount and likeCount in prisma/schema.prisma
- [ ] T006 Create Prisma migration with name 'add_blog_metrics' using npm run prisma:migrate
- [ ] T007 Generate Prisma Client after migration using npm run prisma:generate
- [ ] T008 Remove Shop navigation button from desktop navigation in src/app/App.tsx
- [ ] T009 Remove Shop navigation button from mobile navigation in src/app/App.tsx
- [ ] T010 Remove Shop section type from Section type definition in src/app/App.tsx
- [ ] T011 Remove Shop section rendering logic in src/app/App.tsx
- [ ] T012 Remove UnifiedShop component import in src/app/App.tsx
- [ ] T013 Delete UnifiedShop component file src/app/components/UnifiedShop.tsx

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Portfolio Grid with Category Filtering (Priority: P1) 🎯 MVP

**Goal**: Display all portfolio works in a beautiful responsive grid layout with category filtering

**Independent Test**: Navigate to Works section, verify all portfolio items display in grid, test responsive layout (mobile/tablet/desktop), verify hover effects, test category filtering, click item to view detail

### Implementation for User Story 1

- [ ] T014 [P] [US1] Create PortfolioGrid component with responsive grid layout in src/app/components/PortfolioGrid.tsx
- [ ] T015 [P] [US1] Create utility function to fetch portfolio items from Prisma in src/lib/portfolio-helpers.ts
- [ ] T016 [US1] Implement CSS Grid with responsive columns (4 desktop, 3 tablet, 2 mobile) in src/app/components/PortfolioGrid.tsx
- [ ] T017 [US1] Add hover effects and transitions to portfolio cards in src/app/components/PortfolioGrid.tsx
- [ ] T018 [US1] Implement category/tag filtering functionality in src/app/components/PortfolioGrid.tsx
- [ ] T019 [US1] Add sorting by rating or date in src/app/components/PortfolioGrid.tsx
- [ ] T020 [US1] Add image lazy loading to portfolio grid items in src/app/components/PortfolioGrid.tsx
- [ ] T021 [US1] Implement empty state for filtered portfolio results in src/app/components/PortfolioGrid.tsx
- [ ] T022 [US1] Update Works section to use PortfolioGrid component in src/app/App.tsx
- [ ] T023 [US1] Verify portfolio detail pages show full information and galleries in src/app/components/PortfolioDetail.tsx

**Checkpoint**: At this point, User Story 1 should be fully functional - all portfolio works display beautifully in responsive grid with filtering

---

## Phase 4: User Story 2 - Blog Display Enhancements (Priority: P2)

**Goal**: Display images, tags, view counts, and like counts on blog articles

**Independent Test**: Navigate to Thoughts section, verify blog cards show images, tags, view count, and like count, click blog post, verify detail view shows all information

### Implementation for User Story 2

- [ ] T024 [P] [US2] Update BlogPost interface to include viewCount and likeCount in src/data/database.ts
- [ ] T025 [P] [US2] Create utility function to fetch blog posts from Prisma in src/lib/blog-helpers.ts
- [ ] T026 [US2] Update BlogCard component to display featuredImage in src/app/components/BlogCard.tsx
- [ ] T027 [US2] Add lazy loading attribute to blog images in src/app/components/BlogCard.tsx
- [ ] T028 [US2] Implement image fallback/placeholder for missing featuredImage in src/app/components/BlogCard.tsx
- [ ] T029 [US2] Add tags display as chips/badges in src/app/components/BlogCard.tsx
- [ ] T030 [US2] Add view count display with icon in src/app/components/BlogCard.tsx
- [ ] T031 [US2] Add like count display with icon in src/app/components/BlogCard.tsx
- [ ] T032 [US2] Update BlogDetail component to display featuredImage in src/app/components/BlogDetail.tsx
- [ ] T033 [US2] Add tags display in BlogDetail component in src/app/components/BlogDetail.tsx
- [ ] T034 [US2] Add view count display in BlogDetail component in src/app/components/BlogDetail.tsx
- [ ] T035 [US2] Add like count display in BlogDetail component in src/app/components/BlogDetail.tsx
- [ ] T036 [US2] Ensure blog listings show images with proper aspect ratio in src/app/App.tsx (Thoughts section)

**Checkpoint**: At this point, User Story 2 should be fully functional - all blog posts display images, tags, views, and likes

---

## Phase 5: User Story 3 - Like Interaction (Priority: P3)

**Goal**: Allow users to like blog articles and see the count update in real-time

**Independent Test**: Navigate to Thoughts section, click like button on blog card, verify count updates, refresh page, verify like persists, click like again to unlike, verify count decrements

### Implementation for User Story 3

- [ ] T037 [P] [US3] Create API utility function to increment like count in src/lib/blog-api.ts
- [ ] T038 [P] [US3] Create API utility function to increment view count in src/lib/blog-api.ts
- [ ] T039 [US3] Implement like button click handler in BlogCard component in src/app/components/BlogCard.tsx
- [ ] T040 [US3] Add optimistic UI update for like count in BlogCard component in src/app/components/BlogCard.tsx
- [ ] T041 [US3] Integrate localStorage to track liked articles in BlogCard component in src/app/components/BlogCard.tsx
- [ ] T042 [US3] Implement like button click handler in BlogDetail component in src/app/components/BlogDetail.tsx
- [ ] T043 [US3] Add optimistic UI update for like count in BlogDetail component in src/app/components/BlogDetail.tsx
- [ ] T044 [US3] Integrate localStorage to track liked articles in BlogDetail component in src/app/components/BlogDetail.tsx
- [ ] T045 [US3] Implement view count increment on BlogDetail mount in src/app/components/BlogDetail.tsx
- [ ] T046 [US3] Add debouncing for view count increments in src/app/components/BlogDetail.tsx
- [ ] T047 [US3] Add error handling and revert optimistic updates on failure in src/app/components/BlogCard.tsx
- [ ] T048 [US3] Add error handling and revert optimistic updates on failure in src/app/components/BlogDetail.tsx

**Checkpoint**: At this point, User Story 3 should be fully functional - users can like articles and see counts update in real-time

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T049 [P] Update documentation in README.md with removed Shop section
- [ ] T050 [P] Run ESLint and fix any code quality issues across all modified files
- [ ] T051 [P] Verify responsive design works on mobile, tablet, and desktop for all new components
- [ ] T052 [P] Test image lazy loading performance across Portfolio and Blog sections
- [ ] T053 Verify type safety - no 'any' types introduced in any new or modified files
- [ ] T054 Run quickstart.md validation checklist from specs/001-unified-shop-booking-portfolio/quickstart.md
- [ ] T055 [P] Remove unused shop-related types if no longer needed in src/types/shop.ts
- [ ] T056 Test all navigation flows between Home, Works, Thoughts, and Booking sections
- [ ] T057 Verify portfolio grid handles 50-100 items efficiently
- [ ] T058 Verify blog like tracking works across page refreshes

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-5)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Phase 6)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Independent from other stories
- **User Story 3 (P3)**: Depends on User Story 2 completion (needs blog display components to add like interaction)

### Within Each User Story

- Utility functions before components
- Component structure before interactions
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel (T001, T002)
- All Foundational tasks marked [P] can run in parallel where applicable
- Once Foundational phase completes, User Stories 1 and 2 can start in parallel
- Utility functions within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members (US1 and US2)

---

## Parallel Example: User Story 1

```bash
# Launch utility and component creation together:
Task: "Create PortfolioGrid component with responsive grid layout in src/app/components/PortfolioGrid.tsx"
Task: "Create utility function to fetch portfolio items from Prisma in src/lib/portfolio-helpers.ts"

# These can run in parallel as they don't depend on each other initially
```

---

## Parallel Example: User Story 2

```bash
# Launch interface update and utility creation together:
Task: "Update BlogPost interface to include viewCount and likeCount in src/data/database.ts"
Task: "Create utility function to fetch blog posts from Prisma in src/lib/blog-helpers.ts"

# These can run in parallel as they don't depend on each other
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1 (Portfolio Grid)
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (Portfolio Grid)
   - Developer B: User Story 2 (Blog Display)
3. After User Story 2 completes:
   - Developer B: User Story 3 (Like Interaction)
4. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- All tasks include exact file paths for clarity
- User Story 3 depends on User Story 2 (needs blog display components to add like interaction)
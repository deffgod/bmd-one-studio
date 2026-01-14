# Tasks: Backend API with User Authentication

**Input**: Design documents from `/specs/001-backend-auth/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and dependency installation

- [ ] T001 Install required dependencies (jsonwebtoken, bcryptjs, zod, express-rate-limit) in package.json
- [ ] T002 [P] Install TypeScript type definitions (@types/jsonwebtoken, @types/bcryptjs) in package.json
- [ ] T003 [P] Create directory structure for auth utilities in src/lib/auth/
- [ ] T004 [P] Create directory structure for validation schemas in src/lib/validation/
- [ ] T005 [P] Create directory structure for API endpoints in api/auth/

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T006 Add User model to Prisma schema in prisma/schema.prisma
- [ ] T007 Add createdById field to Portfolio model in prisma/schema.prisma
- [ ] T008 Add authorId field to Blog model in prisma/schema.prisma
- [ ] T009 Add userId field to BookingSession model in prisma/schema.prisma
- [ ] T010 Create Prisma migration for User model and relationships using npm run prisma:migrate -- --name add_user_authentication
- [ ] T011 Generate Prisma Client after migration using npm run prisma:generate
- [ ] T012 [P] Create JWT token generation function in src/lib/auth/jwt.ts
- [ ] T013 [P] Create JWT token validation function in src/lib/auth/jwt.ts
- [ ] T014 [P] Create password hashing utility function in src/lib/auth/password.ts
- [ ] T015 [P] Create password verification utility function in src/lib/auth/password.ts
- [ ] T016 [P] Create JWT validation middleware in src/lib/auth/middleware.ts
- [ ] T017 [P] Create Zod validation schemas for authentication in src/lib/validation/schemas.ts
- [ ] T018 [P] Create Zod validation schemas for portfolio in src/lib/validation/schemas.ts
- [ ] T019 [P] Create Zod validation schemas for blog in src/lib/validation/schemas.ts
- [ ] T020 [P] Create Zod validation schemas for booking in src/lib/validation/schemas.ts
- [ ] T021 [P] Create rate limiting configuration in src/lib/rate-limit.ts
- [ ] T022 Create CORS helper function for API responses in src/lib/cors.ts
- [ ] T023 Create error response helper function in src/lib/errors.ts
- [ ] T024 Create success response helper function in src/lib/errors.ts

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - User Registration and Authentication (Priority: P1) 🎯 MVP

**Goal**: Users can register, log in, receive JWT tokens, and use tokens to access protected endpoints

**Independent Test**: A user can register with email and password, receive a confirmation, log in, and receive a JWT token that allows them to access protected endpoints. This can be tested independently by creating a new account and verifying token-based access.

### Implementation for User Story 1

- [ ] T025 [US1] Implement POST /api/auth/register endpoint in api/auth/register.ts
- [ ] T026 [US1] Add email format validation to register endpoint in api/auth/register.ts
- [ ] T027 [US1] Add password strength validation to register endpoint in api/auth/register.ts
- [ ] T028 [US1] Add duplicate email check to register endpoint in api/auth/register.ts
- [ ] T029 [US1] Implement password hashing in register endpoint in api/auth/register.ts
- [ ] T030 [US1] Implement user creation in register endpoint in api/auth/register.ts
- [ ] T031 [US1] Add rate limiting to register endpoint in api/auth/register.ts (3 per hour per IP)
- [ ] T032 [US1] Implement POST /api/auth/login endpoint in api/auth/login.ts
- [ ] T033 [US1] Add credential validation to login endpoint in api/auth/login.ts
- [ ] T034 [US1] Implement password verification in login endpoint in api/auth/login.ts
- [ ] T035 [US1] Generate access token in login endpoint in api/auth/login.ts
- [ ] T036 [US1] Generate refresh token in login endpoint in api/auth/login.ts
- [ ] T037 [US1] Update lastLoginAt field in login endpoint in api/auth/login.ts
- [ ] T038 [US1] Add rate limiting to login endpoint in api/auth/login.ts (5 per 15 minutes per IP)
- [ ] T039 [US1] Implement POST /api/auth/refresh endpoint in api/auth/refresh.ts
- [ ] T040 [US1] Validate refresh token in refresh endpoint in api/auth/refresh.ts
- [ ] T041 [US1] Generate new access token in refresh endpoint in api/auth/refresh.ts
- [ ] T042 [US1] Add rate limiting to refresh endpoint in api/auth/refresh.ts (10 per minute per IP)
- [ ] T043 [US1] Implement GET /api/auth/profile endpoint in api/auth/profile.ts
- [ ] T044 [US1] Add JWT middleware to profile endpoint in api/auth/profile.ts
- [ ] T045 [US1] Return user profile data (excluding passwordHash) in api/auth/profile.ts
- [ ] T046 [US1] Implement PUT /api/auth/profile endpoint in api/auth/profile.ts
- [ ] T047 [US1] Add JWT middleware to profile update endpoint in api/auth/profile.ts
- [ ] T048 [US1] Add input validation to profile update endpoint in api/auth/profile.ts
- [ ] T049 [US1] Update user profile in database in api/auth/profile.ts

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently. Users can register, log in, refresh tokens, and access their profile.

---

## Phase 4: User Story 2 - Portfolio Content Management (Priority: P2)

**Goal**: Authenticated users can create, read, update, and delete portfolio items through the API

**Independent Test**: An authenticated user can create a new portfolio item via API, retrieve it, update it, and delete it. This can be tested independently by authenticating and performing CRUD operations on portfolio items.

### Implementation for User Story 2

- [ ] T050 [US2] Enhance GET /api/portfolio endpoint with pagination in api/portfolio/index.ts
- [ ] T051 [US2] Add category filtering to GET /api/portfolio endpoint in api/portfolio/index.ts
- [ ] T052 [US2] Add tags filtering to GET /api/portfolio endpoint in api/portfolio/index.ts
- [ ] T053 [US2] Implement POST /api/portfolio endpoint in api/portfolio/index.ts
- [ ] T054 [US2] Add JWT middleware to POST /api/portfolio endpoint in api/portfolio/index.ts
- [ ] T055 [US2] Add input validation to POST /api/portfolio endpoint in api/portfolio/index.ts
- [ ] T056 [US2] Set createdById field when creating portfolio item in api/portfolio/index.ts
- [ ] T057 [US2] Implement GET /api/portfolio/[id] endpoint in api/portfolio/[id].ts
- [ ] T058 [US2] Implement PUT /api/portfolio/[id] endpoint in api/portfolio/[id].ts
- [ ] T059 [US2] Add JWT middleware to PUT /api/portfolio/[id] endpoint in api/portfolio/[id].ts
- [ ] T060 [US2] Add ownership check to PUT /api/portfolio/[id] endpoint in api/portfolio/[id].ts
- [ ] T061 [US2] Add input validation to PUT /api/portfolio/[id] endpoint in api/portfolio/[id].ts
- [ ] T062 [US2] Implement DELETE /api/portfolio/[id] endpoint in api/portfolio/[id].ts
- [ ] T063 [US2] Add JWT middleware to DELETE /api/portfolio/[id] endpoint in api/portfolio/[id].ts
- [ ] T064 [US2] Add ownership check to DELETE /api/portfolio/[id] endpoint in api/portfolio/[id].ts

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently. Authenticated users can manage portfolio items.

---

## Phase 5: User Story 3 - Blog Content Management (Priority: P2)

**Goal**: Authenticated users can create, read, update, and delete blog posts, with view and like tracking

**Independent Test**: An authenticated user can create a blog post, retrieve it, update view/like counts, and manage tags. This can be tested independently by authenticating and performing CRUD operations on blog posts.

### Implementation for User Story 3

- [ ] T065 [US3] Enhance GET /api/blog endpoint with pagination in api/blog/index.ts
- [ ] T066 [US3] Add tags filtering to GET /api/blog endpoint in api/blog/index.ts
- [ ] T067 [US3] Add author filtering to GET /api/blog endpoint in api/blog/index.ts
- [ ] T068 [US3] Add date range filtering to GET /api/blog endpoint in api/blog/index.ts
- [ ] T069 [US3] Implement POST /api/blog endpoint in api/blog/index.ts
- [ ] T070 [US3] Add JWT middleware to POST /api/blog endpoint in api/blog/index.ts
- [ ] T071 [US3] Add input validation to POST /api/blog endpoint in api/blog/index.ts
- [ ] T072 [US3] Set authorId field when creating blog post in api/blog/index.ts
- [ ] T073 [US3] Enhance GET /api/blog/[slug] endpoint to increment view count in api/blog/[slug].ts
- [ ] T074 [US3] Implement PUT /api/blog/[slug] endpoint in api/blog/[slug].ts
- [ ] T075 [US3] Add JWT middleware to PUT /api/blog/[slug] endpoint in api/blog/[slug].ts
- [ ] T076 [US3] Add ownership check to PUT /api/blog/[slug] endpoint in api/blog/[slug].ts
- [ ] T077 [US3] Add input validation to PUT /api/blog/[slug] endpoint in api/blog/[slug].ts
- [ ] T078 [US3] Implement DELETE /api/blog/[slug] endpoint in api/blog/[slug].ts
- [ ] T079 [US3] Add JWT middleware to DELETE /api/blog/[slug] endpoint in api/blog/[slug].ts
- [ ] T080 [US3] Add ownership check to DELETE /api/blog/[slug] endpoint in api/blog/[slug].ts
- [ ] T081 [US3] Enhance POST /api/blog/like/[slug] endpoint with duplicate prevention in api/blog/like/[slug].ts
- [ ] T082 [US3] Add JWT middleware to POST /api/blog/like/[slug] endpoint in api/blog/like/[slug].ts
- [ ] T083 [US3] Add user-based duplicate like check in api/blog/like/[slug].ts

**Checkpoint**: At this point, User Stories 1, 2, AND 3 should all work independently. Authenticated users can manage blog posts with view and like tracking.

---

## Phase 6: User Story 4 - Booking Session Management (Priority: P2)

**Goal**: Users can create, update, retrieve, and submit booking sessions through the API

**Independent Test**: A user can create a booking session, save answers at each step, retrieve session state, and submit completed bookings. This can be tested independently by creating sessions and managing their state.

### Implementation for User Story 4

- [ ] T084 [US4] Implement GET /api/booking/sessions endpoint in api/booking/sessions.ts
- [ ] T085 [US4] Add JWT middleware to GET /api/booking/sessions endpoint in api/booking/sessions.ts
- [ ] T086 [US4] Filter sessions by authenticated user in api/booking/sessions.ts
- [ ] T087 [US4] Add status filtering to GET /api/booking/sessions endpoint in api/booking/sessions.ts
- [ ] T088 [US4] Implement POST /api/booking/sessions endpoint in api/booking/sessions.ts
- [ ] T089 [US4] Add optional JWT middleware to POST /api/booking/sessions endpoint in api/booking/sessions.ts
- [ ] T090 [US4] Set userId field if authenticated in POST /api/booking/sessions endpoint in api/booking/sessions.ts
- [ ] T091 [US4] Add input validation to POST /api/booking/sessions endpoint in api/booking/sessions.ts
- [ ] T092 [US4] Implement GET /api/booking/sessions/[id] endpoint in api/booking/sessions/[id].ts
- [ ] T093 [US4] Add optional JWT middleware to GET /api/booking/sessions/[id] endpoint in api/booking/sessions/[id].ts
- [ ] T094 [US4] Add ownership check for authenticated users in GET /api/booking/sessions/[id] endpoint in api/booking/sessions/[id].ts
- [ ] T095 [US4] Return session with answers and multi-select groups in api/booking/sessions/[id].ts
- [ ] T096 [US4] Implement PUT /api/booking/sessions/[id] endpoint in api/booking/sessions/[id].ts
- [ ] T097 [US4] Add optional JWT middleware to PUT /api/booking/sessions/[id] endpoint in api/booking/sessions/[id].ts
- [ ] T098 [US4] Add ownership check for authenticated users in PUT /api/booking/sessions/[id] endpoint in api/booking/sessions/[id].ts
- [ ] T099 [US4] Update session progress and answers in PUT /api/booking/sessions/[id] endpoint in api/booking/sessions/[id].ts
- [ ] T100 [US4] Add input validation to PUT /api/booking/sessions/[id] endpoint in api/booking/sessions/[id].ts
- [ ] T101 [US4] Implement POST /api/booking/sessions/[id]/submit endpoint in api/booking/sessions/[id]/submit.ts
- [ ] T102 [US4] Add optional JWT middleware to POST /api/booking/sessions/[id]/submit endpoint in api/booking/sessions/[id]/submit.ts
- [ ] T103 [US4] Add ownership check for authenticated users in POST /api/booking/sessions/[id]/submit endpoint in api/booking/sessions/[id]/submit.ts
- [ ] T104 [US4] Mark session as completed in POST /api/booking/sessions/[id]/submit endpoint in api/booking/sessions/[id]/submit.ts
- [ ] T105 [US4] Create BriefSubmission record in POST /api/booking/sessions/[id]/submit endpoint in api/booking/sessions/[id]/submit.ts
- [ ] T106 [US4] Add validation for session completeness in POST /api/booking/sessions/[id]/submit endpoint in api/booking/sessions/[id]/submit.ts

**Checkpoint**: At this point, User Stories 1, 2, 3, AND 4 should all work independently. Users can manage booking sessions with optional authentication.

---

## Phase 7: User Story 5 - User Profile Management (Priority: P3)

**Goal**: Authenticated users can view and update their profile information and change passwords

**Independent Test**: An authenticated user can retrieve their profile, update profile information, and change password. This can be tested independently by authenticating and managing profile data.

### Implementation for User Story 5

- [ ] T107 [US5] Implement PUT /api/auth/password endpoint in api/auth/password.ts
- [ ] T108 [US5] Add JWT middleware to PUT /api/auth/password endpoint in api/auth/password.ts
- [ ] T109 [US5] Add current password verification to PUT /api/auth/password endpoint in api/auth/password.ts
- [ ] T110 [US5] Add new password strength validation to PUT /api/auth/password endpoint in api/auth/password.ts
- [ ] T111 [US5] Hash new password in PUT /api/auth/password endpoint in api/auth/password.ts
- [ ] T112 [US5] Update password in database in PUT /api/auth/password endpoint in api/auth/password.ts
- [ ] T113 [US5] Generate new tokens after password change in PUT /api/auth/password endpoint in api/auth/password.ts
- [ ] T114 [US5] Add rate limiting to PUT /api/auth/password endpoint in api/auth/password.ts (3 per hour per user)

**Checkpoint**: At this point, all user stories should be independently functional. Users have full profile management capabilities.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T115 [P] Add consistent error response format to all endpoints
- [ ] T116 [P] Add consistent success response format to all endpoints
- [ ] T117 [P] Add CORS headers to all API endpoints
- [ ] T118 [P] Add request logging to all endpoints
- [ ] T119 [P] Add security event logging (login attempts, failed auth) in src/lib/auth/middleware.ts
- [ ] T120 [P] Add input sanitization to prevent injection attacks
- [ ] T121 [P] Add environment variable validation on startup
- [ ] T122 [P] Update API documentation with authentication requirements
- [ ] T123 [P] Add JWT token expiration handling in middleware
- [ ] T124 [P] Add database connection error handling
- [ ] T125 [P] Add rate limiting to all authentication endpoints
- [ ] T126 [P] Verify all endpoints return appropriate HTTP status codes
- [ ] T127 [P] Run quickstart.md validation checklist
- [ ] T128 [P] Test all endpoints with Postman/curl
- [ ] T129 [P] Verify password hashes never returned in API responses
- [ ] T130 [P] Verify CORS allows frontend domain only

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Depends on US1 for authentication middleware
- **User Story 3 (P2)**: Can start after Foundational (Phase 2) - Depends on US1 for authentication middleware
- **User Story 4 (P2)**: Can start after Foundational (Phase 2) - Depends on US1 for optional authentication
- **User Story 5 (P3)**: Can start after Foundational (Phase 2) - Depends on US1 for authentication middleware

### Within Each User Story

- Models before services (already done in Foundational phase)
- Core endpoints before enhanced features
- Authentication middleware before protected endpoints
- Input validation before processing
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, user stories can start in parallel (US2, US3, US4 can start after US1 completes)
- All Polish tasks marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members (after US1)

---

## Parallel Example: User Story 1

```bash
# Launch all utility functions in parallel:
Task: "Create JWT token generation function in src/lib/auth/jwt.ts"
Task: "Create password hashing utility function in src/lib/auth/password.ts"
Task: "Create Zod validation schemas for authentication in src/lib/validation/schemas.ts"
Task: "Create rate limiting configuration in src/lib/rate-limit.ts"

# Launch all authentication endpoints in parallel (after utilities):
Task: "Implement POST /api/auth/register endpoint in api/auth/register.ts"
Task: "Implement POST /api/auth/login endpoint in api/auth/login.ts"
Task: "Implement POST /api/auth/refresh endpoint in api/auth/refresh.ts"
Task: "Implement GET /api/auth/profile endpoint in api/auth/profile.ts"
```

---

## Parallel Example: User Story 2

```bash
# Launch portfolio endpoints in parallel (after US1 authentication):
Task: "Enhance GET /api/portfolio endpoint with pagination in api/portfolio/index.ts"
Task: "Implement POST /api/portfolio endpoint in api/portfolio/index.ts"
Task: "Implement GET /api/portfolio/[id] endpoint in api/portfolio/[id].ts"
Task: "Implement PUT /api/portfolio/[id] endpoint in api/portfolio/[id].ts"
Task: "Implement DELETE /api/portfolio/[id] endpoint in api/portfolio/[id].ts"
```

---

## Parallel Example: User Story 3

```bash
# Launch blog endpoints in parallel (after US1 authentication):
Task: "Enhance GET /api/blog endpoint with pagination in api/blog/index.ts"
Task: "Implement POST /api/blog endpoint in api/blog/index.ts"
Task: "Enhance GET /api/blog/[slug] endpoint to increment view count in api/blog/[slug].ts"
Task: "Implement PUT /api/blog/[slug] endpoint in api/blog/[slug].ts"
Task: "Implement DELETE /api/blog/[slug] endpoint in api/blog/[slug].ts"
Task: "Enhance POST /api/blog/like/[slug] endpoint with duplicate prevention in api/blog/like/[slug].ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1 (Authentication)
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Add User Story 4 → Test independently → Deploy/Demo
6. Add User Story 5 → Test independently → Deploy/Demo
7. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (P1 - MVP)
3. Once User Story 1 is done:
   - Developer A: User Story 2 (Portfolio)
   - Developer B: User Story 3 (Blog)
   - Developer C: User Story 4 (Booking)
4. Once User Stories 2-4 are done:
   - Developer A: User Story 5 (Profile Management)
5. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify all endpoints work with Postman/curl before moving to next story
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- User Story 1 (Authentication) is the MVP and must be completed first
- User Stories 2-4 can be worked on in parallel after US1 completes
- User Story 5 is lowest priority and can be done last

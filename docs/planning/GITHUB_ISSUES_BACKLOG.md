# BitWrite Website — Initial GitHub Issues Backlog

- **Repository:** `bitwrite-dev/BitWrite-Website`
- **Scope:** First public website release
- **Status:** Proposed issue breakdown
- **Rule:** Create only the issues in this document for the initial implementation. Licensing and commerce are intentionally excluded.

## Labels

Suggested labels:

- `phase:foundation`
- `phase:frontend`
- `phase:backend`
- `phase:website`
- `phase:release`
- `type:feature`
- `type:chore`
- `type:testing`
- `type:documentation`
- `priority:high`
- `priority:medium`

---

## Epic 1 — Repository and Development Foundation

### BW-WEB-001 — Inspect repository and establish baseline

**Labels:** `phase:foundation`, `type:chore`, `priority:high`

**Description**

Inspect the existing private repository and establish its baseline before adding application code.

**Tasks**
- Confirm default branch and current working tree.
- Review existing files and preserve existing work.
- Confirm repository naming and project conventions.
- Record any existing constraints in the README.

**Acceptance criteria**
- Existing repository state is understood.
- No existing work is overwritten.
- Initial project conventions are recorded.

### BW-WEB-002 — Create monorepo directory structure

**Labels:** `phase:foundation`, `type:chore`, `priority:high`

**Description**

Create the initial repository structure for the public frontend, minimal backend, tests, documentation, scripts, and CI.

**Tasks**
- Add `src/frontend`.
- Add `src/backend` only for the API project.
- Add `tests`, `docs`, `scripts`, and `.github/workflows`.
- Add or update `.gitignore`.

**Acceptance criteria**
- Structure is committed.
- No unused placeholder projects are created.
- Ignore rules cover frontend and .NET generated files and local secrets.

### BW-WEB-003 — Add repository README and local setup instructions

**Labels:** `phase:foundation`, `type:documentation`, `priority:high`

**Description**

Document the purpose of the website, repository layout, prerequisites, and local development commands.

**Acceptance criteria**
- README explains the initial scope and excluded features.
- Setup and run commands are documented.
- Required environment variables are documented without exposing secrets.

---

## Epic 2 — Application Skeleton

### BW-WEB-004 — Initialize React and TypeScript frontend

**Labels:** `phase:frontend`, `type:chore`, `priority:high`

**Description**

Create the frontend application using the approved React and TypeScript setup.

**Tasks**
- Initialize the application in `src/frontend`.
- Enable TypeScript strict mode.
- Configure linting and formatting.
- Add a minimal application entry point.
- Add a production build command.

**Acceptance criteria**
- Frontend runs locally.
- Type-check, lint, and production build succeed.
- No unnecessary UI or state-management dependencies are added.

### BW-WEB-005 — Initialize minimal ASP.NET Core API

**Labels:** `phase:backend`, `type:chore`, `priority:high`

**Description**

Create a minimal ASP.NET Core Web API for server-side website functionality.

**Tasks**
- Create the API project in `src/backend`.
- Add a health endpoint.
- Configure development and production settings.
- Enable OpenAPI in the appropriate environments.
- Configure structured logging using built-in capabilities initially.

**Acceptance criteria**
- API runs locally.
- Health endpoint returns a successful response.
- API builds successfully.
- No database or authentication is added without an approved use case.

### BW-WEB-006 — Configure frontend and backend local development

**Labels:** `phase:foundation`, `type:chore`, `priority:high`

**Description**

Make it straightforward to run the frontend and API together during development.

**Tasks**
- Configure frontend API base URL through environment variables.
- Configure local CORS origins.
- Add root-level scripts or documented commands.
- Document local HTTPS requirements where applicable.

**Acceptance criteria**
- Both applications can run locally.
- Frontend can call the API.
- Production CORS is not unrestricted.
- No credentials are committed.

---

## Epic 3 — Visual Foundation

### BW-WEB-007 — Define BitWrite website visual direction

**Labels:** `phase:website`, `type:feature`, `priority:high`

**Description**

Establish the visual direction for the corporate website before implementing all pages.

**Tasks**
- Define color and typography tokens.
- Define content width, spacing, and responsive breakpoints.
- Define button, link, card, and surface styles.
- Confirm light/dark theme approach if required.

**Acceptance criteria**
- A consistent set of design tokens exists.
- Visual direction is applied to a representative page.
- Design remains readable and responsive.

### BW-WEB-008 — Implement shared website layout and navigation

**Labels:** `phase:website`, `type:feature`, `priority:high`

**Description**

Implement the reusable page shell.

**Tasks**
- Header and primary navigation.
- Mobile navigation.
- Footer.
- Shared page container and section primitives.
- Accessible focus and active navigation states.

**Acceptance criteria**
- Layout is shared across public pages.
- Navigation works with mouse, touch, and keyboard.
- Mobile navigation is usable at narrow widths.

---

## Epic 4 — Public Website Pages

### BW-WEB-009 — Implement homepage

**Labels:** `phase:website`, `type:feature`, `priority:high`

**Description**

Build the BitWrite homepage with clear brand positioning and paths to product discovery.

**Suggested sections**
- Hero and brand statement
- Product highlights
- Engineering principles or capabilities
- Selected product links
- Call to action
- Footer

**Acceptance criteria**
- Homepage communicates what BitWrite is.
- Product links are visible and functional.
- Content is approved and does not imply unavailable capabilities.
- Responsive behavior is verified.

### BW-WEB-010 — Implement products overview page

**Labels:** `phase:website`, `type:feature`, `priority:high`

**Description**

Create a page that presents the BitWrite product portfolio.

**Acceptance criteria**
- Products are displayed consistently.
- Each product has a name, summary, and status.
- Each product links to its detail page.
- Empty or unpublished products are not exposed accidentally.

### BW-WEB-011 — Implement reusable product detail page

**Labels:** `phase:website`, `type:feature`, `priority:high`

**Description**

Create a reusable product detail page driven by structured product content.

**Acceptance criteria**
- Product name, description, capabilities, and status are displayed.
- Documentation and approved repository links are supported.
- Missing optional links do not produce broken UI.
- Unknown product routes show the not-found page.

### BW-WEB-012 — Implement About BitWrite page

**Labels:** `phase:website`, `type:feature`, `priority:medium`

**Description**

Create the corporate about page.

**Acceptance criteria**
- Page presents the BitWrite mission and engineering focus.
- Content is consistent with the brand positioning.
- Layout is responsive.

### BW-WEB-013 — Implement Contact page

**Labels:** `phase:website`, `type:feature`, `priority:medium`

**Description**

Create a contact page with a verified contact path.

**Acceptance criteria**
- A working contact method is displayed.
- If a form is used, it has server-side validation and a configured delivery destination.
- Success is shown only after successful processing.
- Failure and validation states are understandable.

### BW-WEB-014 — Implement not-found page and route handling

**Labels:** `phase:website`, `type:feature`, `priority:medium`

**Description**

Provide a clear not-found experience for unknown routes.

**Acceptance criteria**
- Unknown routes display a branded not-found page.
- Users can navigate back to the homepage or products page.

---

## Epic 5 — Product Content and External Links

### BW-WEB-015 — Define typed product content model

**Labels:** `phase:frontend`, `type:feature`, `priority:high`

**Description**

Define a typed, repository-managed source for public product information.

**Suggested fields**
- `slug`
- `name`
- `summary`
- `description`
- `status`
- `capabilities`
- `documentationUrl`
- `repositoryUrl`
- `websiteUrl`
- `image`

**Acceptance criteria**
- Product data has a single source of truth.
- Required fields are validated.
- Optional URLs are handled safely.
- UI components do not duplicate product metadata.

### BW-WEB-016 — Add initial approved BitWrite product entries

**Labels:** `phase:website`, `type:feature`, `priority:high`

**Description**

Add the initial product entries using approved public descriptions and status labels.

**Acceptance criteria**
- Only approved product information is published.
- Product status is accurate.
- Documentation and repository links are verified before publication.

### BW-WEB-017 — Add product documentation and resource links

**Labels:** `phase:website`, `type:feature`, `priority:medium`

**Description**

Connect product pages to their independently hosted documentation and approved resources.

**Acceptance criteria**
- Each configured link opens the intended destination.
- External links are clearly identified.
- Missing links are omitted rather than replaced with placeholders.

---

## Epic 6 — SEO, Accessibility, and Quality

### BW-WEB-018 — Implement page metadata and social sharing metadata

**Labels:** `phase:website`, `type:feature`, `priority:medium`

**Description**

Add page-specific metadata for search engines and social sharing.

**Acceptance criteria**
- Each public page has a meaningful title and description.
- Canonical URL behavior is defined.
- Open Graph metadata is configured.
- No duplicate or placeholder metadata remains.

### BW-WEB-019 — Add sitemap and robots configuration

**Labels:** `phase:website`, `type:feature`, `priority:medium`

**Description**

Configure crawl discovery and indexing rules for the public website.

**Acceptance criteria**
- Sitemap contains intended public routes.
- robots rules do not block public pages accidentally.
- Non-production environments are not unintentionally indexed.

### BW-WEB-020 — Perform responsive and accessibility review

**Labels:** `phase:release`, `type:testing`, `priority:high`

**Description**

Review the website across common viewport sizes and accessibility basics.

**Acceptance criteria**
- Main pages work on mobile, tablet, and desktop.
- Keyboard navigation works.
- Interactive controls have accessible names.
- Images have appropriate alternative text.
- No critical contrast or focus visibility issues remain.

### BW-WEB-021 — Add frontend automated tests

**Labels:** `phase:release`, `type:testing`, `priority:medium`

**Description**

Add tests for important frontend behavior.

**Acceptance criteria**
- Tests cover navigation and product rendering.
- Tests cover not-found behavior.
- Test command runs in CI.

### BW-WEB-022 — Add backend automated tests

**Labels:** `phase:release`, `type:testing`, `priority:medium`

**Description**

Add tests for implemented API behavior.

**Acceptance criteria**
- Health endpoint is tested.
- Contact validation and processing are tested if implemented.
- Test command runs in CI.

---

## Epic 7 — CI and First Release

### BW-WEB-023 — Configure GitHub Actions validation workflow

**Labels:** `phase:release`, `type:chore`, `priority:high`

**Description**

Add CI validation for the frontend and backend.

**Acceptance criteria**
- Workflow runs on pull requests and pushes to the agreed branches.
- Frontend lint, type-check, tests, and build run.
- Backend build and tests run.
- Failed checks block successful validation.

### BW-WEB-024 — Prepare production configuration and deployment documentation

**Labels:** `phase:release`, `type:documentation`, `priority:high`

**Description**

Document the required production settings and repeatable deployment process.

**Acceptance criteria**
- Hosting assumptions are documented.
- Environment variables are listed.
- HTTPS and domain configuration are documented.
- Secrets are supplied securely and are not committed.
- Health monitoring and basic rollback steps are described.

### BW-WEB-025 — Release the first public BitWrite website

**Labels:** `phase:release`, `type:feature`, `priority:high`

**Description**

Complete release verification and publish the first public version.

**Acceptance criteria**
- All required initial pages are published.
- Critical links and contact path are verified.
- CI is green.
- Production build succeeds.
- No unfinished login, licensing, checkout, or customer portal UI is exposed.
- Release notes and deployment reference are recorded.

---

## Backlog Execution Order

Recommended order:

1. `BW-WEB-001` to `BW-WEB-006`
2. `BW-WEB-007` and `BW-WEB-008`
3. `BW-WEB-015` and `BW-WEB-016`
4. `BW-WEB-009` to `BW-WEB-014`
5. `BW-WEB-017` to `BW-WEB-019`
6. `BW-WEB-020` to `BW-WEB-024`
7. `BW-WEB-025`

Dependencies may be adjusted after repository inspection. Keep issues small enough to implement and review independently.

## Explicitly Not in This Backlog

Do not create initial-release issues for:

- User registration or login
- Customer portal
- Product purchase or checkout
- Payment integration
- License issuance, activation, validation, or renewal
- Subscription management
- Admin CMS
- Microservices or Kubernetes deployment

These belong to a separate future planning effort.

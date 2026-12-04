# BitWrite Website — Technology Stack

- **Status:** Recommended baseline for the first implementation
- **Architecture style:** Simple monorepo; minimal backend; no microservices
- **Scope:** Public corporate website only

## 1. Technology Decisions

| Area | Recommended technology | Usage |
|---|---|---|
| Frontend | Next.js (React + TypeScript) | Public website UI |
| Frontend build tooling | Next.js | Local development and production bundling |
| Styling | Tailwind CSS | Responsive styling and design tokens |
| Routing | Next.js App Router | File-system based page routing |
| Backend | Not required | No backend for the initial release |
| Backend language | Not applicable | Not applicable |
| API contract | Not applicable | Not applicable |
| Testing — frontend | Vitest + React Testing Library | Component and behavior tests |
| Browser testing | Playwright | Critical end-to-end flows |
| Testing — backend | Not applicable | No backend tests for the initial release |
| Code quality | ESLint + Prettier | Frontend linting and formatting |
| CI | GitHub Actions | Build and test validation |
| Source control | GitHub | Private monorepo |

Use currently supported stable releases at implementation time. Pin SDK and package versions in the repository; do not rely on floating versions in CI.

## 2. Frontend

### Next.js + React + TypeScript

Use Next.js with the App Router for reusable UI composition and TypeScript for type-safe page and product content models.

Guidelines:

- Enable TypeScript strict mode.
- Use Next.js App Router for file-system based routing.
- Prefer static rendering (SSG) for public pages.
- Keep page-level composition separate from reusable components.
- Avoid putting all application behavior into one large component.
- Keep product content separate from presentation.
- Prefer semantic HTML and accessible controls.

### Next.js Build Tooling

Use Next.js for local development and production builds. Keep environment-specific configuration explicit.

### Tailwind CSS

Use Tailwind CSS for styling. Define a small set of design tokens for colors, typography, spacing, radii, and layout widths. Avoid introducing a second styling system unless a concrete need appears.

### Rendering Strategy

Prefer Static Site Generation (SSG) for all public pages. Public corporate websites benefit from pre-rendered HTML for SEO and initial loading. Use server-side rendering only when a concrete requirement justifies it.

Do not combine multiple routing/rendering frameworks. Use Next.js App Router consistently.

## 3. Backend

No backend is required for the initial public website. The frontend is deployable as a static website. Introduce server-side capabilities only when a concrete requirement (such as a contact form submission endpoint) justifies them.

Do not introduce an ASP.NET Core backend, CQRS, message brokers, distributed caches, or a database without a current requirement.

## 4. Database

A database is **not required** for the initial public website.

Product catalog content can initially live as typed content files in the frontend repository. Do not add a database unless a concrete server-side feature requires persistent data.

Do not add Entity Framework Core or database migrations to the first skeleton unless the implementation scope actually needs persistence.

## 5. Architecture and Repository

Use a monorepo:

```text
BitWrite-Website/
├── src/
│   └── frontend/
├── tests/
├── docs/
├── scripts/
└── .github/
    └── workflows/
```

Start with a straightforward frontend application. Do not create placeholder projects or folders that have no implementation purpose.

## 6. API and Local Development

No backend API exists for the initial release. Configure frontend development commands through Next.js. Do not configure CORS or API base URLs unless a backend is introduced.

## 7. Quality and Automation

- Frontend lint and type-check must run in CI.
- Frontend production build must run in CI.
- Add Playwright tests for the most important user journeys once the pages exist.
- Keep dependency updates controlled and reviewable.

## 8. Deployment

The hosting provider and deployment topology are not fixed by this document.

The deployment must support:

- Static frontend hosting appropriate to SSG rendering
- HTTPS
- Environment-specific configuration
- A repeatable build and deployment pipeline

## 9. Explicitly Deferred Technologies

Do not add these to the initial implementation without a demonstrated requirement:

- ASP.NET Core backend
- PostgreSQL
- Redis
- Message broker
- Kubernetes
- Docker-based orchestration
- Microservices
- Authentication provider
- Payment gateway
- License server
- CMS
- Distributed tracing platform

These are not rejected permanently; they are outside the current public-website scope.

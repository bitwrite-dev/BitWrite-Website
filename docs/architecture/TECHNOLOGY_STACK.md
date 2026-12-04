# BitWrite Website — Technology Stack

- **Status:** Recommended baseline for the first implementation
- **Architecture style:** Simple monorepo; minimal backend; no microservices
- **Scope:** Public corporate website only

## 1. Technology Decisions

| Area | Recommended technology | Usage |
|---|---|---|
| Frontend | React + TypeScript | Public website UI |
| Frontend build tooling | Vite | Local development and production bundling |
| Styling | Tailwind CSS | Responsive styling and design tokens |
| Routing | React Router | Client-side page routing if SPA routing is used |
| Backend | ASP.NET Core Web API | Only required server-side endpoints |
| Backend language | C# | Backend implementation |
| API contract | OpenAPI | Document and inspect backend endpoints |
| Testing — frontend | Vitest + React Testing Library | Component and behavior tests |
| Browser testing | Playwright | Critical end-to-end flows |
| Testing — backend | xUnit | API and backend tests |
| Code quality | ESLint + Prettier | Frontend linting and formatting |
| CI | GitHub Actions | Build and test validation |
| Source control | GitHub | Private monorepo |

Use currently supported stable releases at implementation time. Pin SDK and package versions in the repository; do not rely on floating versions in CI.

## 2. Frontend

### React + TypeScript

Use React for reusable UI composition and TypeScript for type-safe page and product content models.

Guidelines:

- Enable TypeScript strict mode.
- Keep page-level composition separate from reusable components.
- Avoid putting all application behavior into one large component.
- Keep product content separate from presentation.
- Prefer semantic HTML and accessible controls.

### Vite

Use Vite for fast local development and production builds. Keep environment-specific configuration explicit.

### Tailwind CSS

Use Tailwind CSS for styling. Define a small set of design tokens for colors, typography, spacing, radii, and layout widths. Avoid introducing a second styling system unless a concrete need appears.

### Routing and rendering

React Router is suitable if the first implementation is a client-rendered SPA. However, public corporate websites benefit from server-rendered or pre-rendered HTML for SEO and initial loading.

Before implementation, make one practical rendering choice:

- Prefer a React framework with SSR/SSG if SEO, crawlability, and content-driven pages are primary requirements.
- Use Vite + React Router if the team explicitly chooses a client-rendered SPA and accepts the associated SEO trade-offs or adds a pre-rendering strategy.

Do not combine multiple routing/rendering frameworks. Select one approach and keep it consistent.

## 3. Backend

Use ASP.NET Core Web API for server-side capabilities that the browser should not perform directly, such as a contact submission workflow.

Guidelines:

- Keep the backend minimal.
- Separate API contracts from internal implementation.
- Validate all incoming data server-side.
- Keep secrets in environment configuration or a secret manager.
- Add structured logging and a health endpoint.
- Use dependency injection built into ASP.NET Core.
- Do not introduce CQRS, message brokers, distributed caches, or a database without a current requirement.

## 4. Database

A database is **not required by default** for the initial public website.

Product catalog content can initially live as typed content files in the frontend repository. Add PostgreSQL only when a concrete server-side feature requires persistent data, such as managed content, submissions, or future account functionality.

Do not add Entity Framework Core or database migrations to the first skeleton unless the implementation scope actually needs persistence.

## 5. Architecture and Repository

Use a monorepo:

```text
BitWrite-Website/
├── src/
│   ├── frontend/
│   └── backend/
├── tests/
├── docs/
├── scripts/
└── .github/
    └── workflows/
```

Start with a straightforward frontend application and a small API project. A modular monolith can be adopted if backend business capabilities grow, but do not create multiple modules or projects without a real boundary and use case.

## 6. API and Local Development

- Use HTTPS for local backend development where practical.
- Configure frontend API base URL through environment variables.
- Configure CORS for known local and production origins; do not use unrestricted production CORS.
- Publish an OpenAPI document for the API.
- Provide simple root-level commands or scripts for starting the frontend and backend.

## 7. Quality and Automation

- Frontend lint and type-check must run in CI.
- Frontend production build must run in CI.
- Backend build and tests must run in CI.
- Add Playwright tests for the most important user journeys once the pages exist.
- Keep dependency updates controlled and reviewable.

## 8. Deployment

The hosting provider and deployment topology are not fixed by this document.

The deployment must support:

- Static frontend hosting or a frontend application host appropriate to the selected rendering strategy
- ASP.NET Core hosting only if the backend is required
- HTTPS
- Environment-specific configuration
- Health monitoring for the backend
- A repeatable build and deployment pipeline

## 9. Explicitly Deferred Technologies

Do not add these to the initial implementation without a demonstrated requirement:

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

# BitWrite Website

Official BitWrite website and documentation platform — product information, architecture, technical guides, developer resources, and plugin development documentation.

## Project Overview

BitWrite Website is the official public corporate website for BitWrite, a software engineering brand building developer-oriented products and infrastructure solutions. Its purpose is to explain the BitWrite brand, present its products, provide clear paths to product documentation and source repositories where appropriate, and give visitors a way to contact the company.

This is not the runtime or administration interface of any BitWrite product. It is a public website intended for anonymous visitors.

## Project Scope

The initial release of BitWrite Website includes:

- **Company introduction** — Brand positioning and engineering focus.
- **Product overview** — A public product portfolio page listing BitWrite products.
- **Product detail pages** — Dedicated pages for individual products with descriptions, capabilities, status, and links to documentation.
- **Product documentation and resource links** — Links to independently hosted product documentation sites (e.g., `docs.bitwrite.dev/ocelot-console`, `docs.bitwrite.dev/foundation`).
- **About page** — Corporate mission and engineering focus.
- **Contact page** — Public contact information and communication channels.

## Out of Scope

The following capabilities are explicitly deferred and are not part of the initial website release:

- License management (issuance, activation, validation, renewal, revocation)
- Commerce and payment processing (purchasing, shopping cart, checkout)
- Customer portal
- User authentication and registration
- Administrative CMS
- Database-backed content management

These capabilities may be considered in a separate product and licensing discussion after the public website is operational.

## Repository Structure

```
BitWrite-Website/
├── .github/
│   └── workflows/
├── .gitignore
├── README.md
├── docs/
│   ├── architecture/
│   ├── decisions/
│   ├── operations/
│   ├── planning/
│   └── product/
├── scripts/
├── src/
│   ├── backend/
│   └── frontend/
└── tests/
```

| Directory | Purpose |
|---|---|
| `docs/` | Project documentation: product overview, technology stack, implementation roadmap, and issue backlog |
| `src/frontend/` | Public website frontend application (not yet initialized) |
| `src/backend/` | Minimal backend API (not yet implemented; introduced only if server-side functionality is required) |
| `tests/` | Automated tests for frontend and backend (not yet added) |
| `scripts/` | Development and deployment scripts (not yet added) |
| `.github/workflows/` | CI/CD workflows (not yet configured) |

## Documentation

The following project documents are maintained in this repository:

- [Project Overview](docs/product/PROJECT_OVERVIEW.md) — Scope, purpose, principles, and excluded features
- [Platform Specification](docs/architecture/BITWRITE_PLATFORM_SPECIFICATION.md) — Broader BitWrite platform vision and long-term capabilities
- [Technology Stack](docs/architecture/TECHNOLOGY_STACK.md) — Recommended technologies and implementation direction
- [Implementation Roadmap](docs/planning/IMPLEMENTATION_ROADMAP.md) — Delivery phases and exit criteria
- [GitHub Issues Backlog](docs/planning/GITHUB_ISSUES_BACKLOG.md) — Proposed initial issue breakdown

## Technology Stack

**Confirmed architectural direction:**

- Public corporate website (no customer portal, no admin CMS)
- Monorepo structure
- No database or CMS for the initial release
- No microservices or distributed infrastructure

**Technologies under evaluation (not yet selected):**

- Frontend framework: React + TypeScript with Vite, or a React framework with SSR/SSG
- Styling: Tailwind CSS
- Routing: React Router (if SPA) or framework routing
- Backend: ASP.NET Core Web API (only if server-side functionality is required)
- Testing: Vitest, React Testing Library, Playwright, xUnit
- CI/CD: GitHub Actions

No technology choice above should be treated as finalized. The frontend rendering strategy must be decided before application initialization.

## Development Setup

The repository is currently in the foundation phase. No application code has been initialized:

- No frontend project exists (`src/frontend/` is empty)
- No backend project exists (`src/backend/` is empty)
- No package manager manifests exist (`package.json`, `.csproj`, etc.)
- No CI workflows exist

Local application setup instructions will be added when the frontend is initialized. To contribute, review the planning documents listed above first.

## Project Status

This project is under active development. The initial application has not yet been initialized. The repository tracks planning documentation only until the frontend and backend applications are scaffolded.

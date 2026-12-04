## Relationship to the Platform Specification

The `BITWRITE_PLATFORM_SPECIFICATION.md` document describes
the broader BitWrite platform vision and its potential future
capabilities.

This repository currently focuses only on the BitWrite corporate
website and its initial public release.

The platform specification must not be interpreted as an instruction
to implement all platform capabilities in this repository.

The initial implementation scope is defined by:
- `PROJECT_OVERVIEW.md`
- `IMPLEMENTATION_ROADMAP.md`
- `GITHUB_ISSUES_BACKLOG.md`

Features such as licensing, commerce, payments, customer accounts,
and customer portal are explicitly deferred.

# BitWrite Website — Project Overview

- **Repository:** `bitwrite-dev/BitWrite-Website`
- **Repository visibility:** Private
- **Document status:** Initial implementation baseline
- **Scope:** Corporate website and public product presentation
- **Out of scope for this phase:** Licensing, checkout, payments, subscriptions, and customer commerce workflows

## 1. Project Purpose

The BitWrite Website is the official public web presence of BitWrite. Its primary purpose is to explain the BitWrite brand, present its products, provide clear paths to product documentation and source repositories where appropriate, and give visitors a way to contact the company.

This project is not the runtime or administration interface of any BitWrite product. It is the corporate website and, in later phases, may become the entry point to additional BitWrite online services.

## 2. Product Principles

1. **Ship a useful website early.** Prefer a small working implementation over speculative infrastructure.
2. **Keep the first release focused.** Do not implement commerce or licensing as part of the initial website.
3. **Keep product documentation independent.** Each product owns and publishes its documentation separately. The corporate website links to those documentation sites.
4. **Avoid premature distributed architecture.** Start with a simple deployable application and introduce additional modules only when real requirements justify them.
5. **Keep the public website fast and accessible.** Use responsive layouts, semantic HTML, accessible interactions, and optimized assets.
6. **Keep future options open without implementing them now.** Do not create empty abstractions for hypothetical features.

## 3. Initial Website Capabilities

### 3.1 Public pages

The initial release should include:

- Home
- Products overview
- Product detail pages
- About BitWrite
- Contact
- Privacy page, if analytics, forms, or other data collection require it
- Not-found page

### 3.2 Product presentation

A product entry should support the information needed by the public website:

- Product name
- Short summary
- Full description
- Product status (for example: Available, Preview, In Development)
- Key capabilities
- Product website or application link, when available
- Documentation URL
- Source repository URL, when public and approved for publication
- Product imagery or visual identity

Product information should initially be maintained in the website repository as structured content/configuration. A database-backed product management interface is not required for the first release.

### 3.3 Contact

The initial website may provide a contact form if a reliable delivery mechanism is configured. If no email or form delivery integration is ready, publish a direct contact method instead of shipping a non-functional form.

## 4. Explicitly Excluded from the Initial Release

The following capabilities are not part of the first implementation:

- Customer registration and login
- Customer portal
- Product purchasing
- Shopping cart and checkout
- Payment provider integration
- License issuance, activation, validation, renewal, or revocation
- Subscription management
- Product entitlement management
- Admin CMS
- Multi-tenant support
- Microservices
- Product runtime or gateway management

These topics may be considered in a separate product and licensing discussion after the public website is operational.

## 5. High-Level Application Shape

The repository is a monorepo containing the public frontend and a backend API where server-side functionality is genuinely required.

```text
BitWrite-Website/
├── src/
│   ├── frontend/
│   │   ├── public/
│   │   └── src/
│   │       ├── app/
│   │       ├── components/
│   │       ├── content/
│   │       ├── features/
│   │       ├── layouts/
│   │       ├── pages/
│   │       ├── styles/
│   │       └── assets/
│   └── backend/
│       └── BitWrite.Website.Api/
├── tests/
│   ├── frontend/
│   └── backend/
├── docs/
├── scripts/
├── .github/
│   └── workflows/
├── .gitignore
└── README.md
```

The exact folder structure can be adjusted to the generated application and chosen tooling. Do not create placeholder projects or folders that have no implementation purpose.

### Frontend responsibilities

- Render the public website
- Own page layouts, navigation, responsive behavior, and visual components
- Present product content
- Link to external documentation and approved resources
- Call the backend only for capabilities that require server-side processing

### Backend responsibilities

The backend should remain small in the initial release. It may host:

- Contact form submission endpoint, if a server-side form workflow is implemented
- Health endpoint
- Future server-side public website capabilities when justified

Do not add authentication, persistence, or a database merely to make the backend appear more complete.

## 6. Product Documentation Boundary

Product documentation is maintained independently from this repository. For example:

- `docs.bitwrite.dev/ocelot-console`
- `docs.bitwrite.dev/foundation`

The corporate website should store documentation URLs as product metadata and link visitors to the relevant documentation site. Documentation build pipelines and product documentation source repositories are outside this project's initial implementation scope.

## 7. Quality Requirements

- Responsive behavior for mobile, tablet, and desktop
- Accessible navigation and interactive controls
- Semantic HTML and keyboard accessibility
- Good loading performance and optimized images
- Search-engine-friendly page titles, descriptions, canonical URLs, and social metadata
- Consistent visual language and reusable components
- No secrets or environment-specific credentials committed to Git
- Clear local development and deployment instructions
- Automated build and test checks in CI

## 8. Initial Definition of Done

The first release is considered ready when:

1. The website can be run locally using documented commands.
2. The home, products, product detail, about, and contact pages are implemented.
3. Product pages use structured content and link to the correct external documentation.
4. The website is responsive and has no critical accessibility or navigation issues.
5. Frontend and backend builds pass in CI.
6. The production deployment process is documented and repeatable.
7. No unfinished licensing, commerce, login, or customer portal features are exposed in the UI.

## 9. Working Agreement

Implementation should proceed in small, reviewable increments. Before adding a new infrastructure dependency, database, external service, or architectural layer, explain the concrete requirement it solves. Prefer completing the public website over expanding the architecture.

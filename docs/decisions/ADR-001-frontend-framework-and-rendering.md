# ADR-001 — Frontend Framework and Rendering Strategy

## Status

Accepted

## Context

BitWrite Website is a public corporate and product website. Its primary audiences are anonymous visitors who need to discover products, read documentation, and contact the company. The site must be fast, SEO-friendly, and easy to deploy as a static website.

The previous technology guidance (`TECHNOLOGY_STACK.md`) presented two options:

1. Vite + React + React Router (client-rendered SPA)
2. A React framework with SSR/SSG

No decision had been recorded. The implementation could not proceed without selecting one approach, because the choice affects scaffolding, routing, rendering, build tooling, and deployment.

## Decision

Use **Next.js** with the **App Router**, **React**, and **TypeScript**, with **Static Site Generation (SSG)** by default for public pages.

## Selected Technologies

| Area | Selection |
|---|---|
| Framework | Next.js |
| UI Library | React |
| Language | TypeScript |
| Router | Next.js App Router |
| Rendering | Static Site Generation (SSG) by default |
| Styling | Tailwind CSS |
| Package Manager | npm |
| Unit/Component Testing | Vitest + React Testing Library |
| E2E Testing | Playwright |
| Code Quality | ESLint + Prettier |
| CI | GitHub Actions |
| Backend | Not required for the initial release |
| Database | Not required |

## Rendering Strategy

All public pages are statically generated at build time. Next.js App Router is used for file-system based routing. Server-side rendering is not used unless a concrete requirement justifies it.

## Consequences

### Positive

- Public pages are pre-rendered HTML, improving SEO and initial page load performance.
- The site can be deployed as static files to inexpensive static hosting.
- No backend infrastructure is required for the initial release, keeping operations simple.
- Next.js provides a unified solution for framework, routing, and build tooling, reducing the number of dependencies.

### Negative

- Next.js is a larger dependency set than Vite + React Router alone.
- If server-side functionality (e.g., a contact form endpoint) is later required, a separate backend or serverless function will need to be introduced.

## Alternatives Considered

### Vite + React + React Router (client-rendered SPA)

Rejected for this project. A client-rendered SPA ships minimal HTML to the browser and renders content client-side. This harms SEO and initial loading performance for a content-driven public website. While a pre-rendering strategy could be added, it would introduce additional complexity and tooling beyond what is justified for the initial release.

## Reasons for Rejecting the Alternative

SEO, crawlability, and initial page load are primary requirements for BitWrite Website, as stated in `PROJECT_OVERVIEW.md` (§7) and `TECHNOLOGY_STACK.md`. SSG with Next.js satisfies these requirements out of the box without additional pre-rendering infrastructure. The simplicity of not needing a backend further favors Next.js for this release.

# BitWrite Website — Visual Direction

**Status:** Approved in principle, awaiting final sign-off after contrast verification

**Scope:** Initial public corporate and product website release

**Technology context:** Next.js App Router, React, TypeScript, Tailwind CSS v4, Static Site Generation (SSG)

---

## 1. Brand Personality and Visual Principles

### Brand Positioning

BitWrite is positioned as an engineering-focused software brand. The tagline from the platform specification is:

> **BitWrite: Engineering Reliable Software Platforms.**

The website must communicate professional engineering, technical credibility, reliability, stability, and clarity. It is a corporate/product website for a developer-focused technology brand — not a SaaS dashboard, not a consumer application, not a marketing landing page.

### Visual Principles

1. **Clarity over decoration.** Every visual element must serve a communication purpose. No decorative gradients, shadows, or animations that do not aid understanding.
2. **Technical credibility.** The design should feel precise, measured, and reliable — like well-engineered software.
3. **Developer-focused.** Information density should respect a technical audience: scannable, structured, code-friendly typography, clear navigation to documentation and source repositories.
4. **Reusable across products.** The visual system must accommodate multiple products and future portfolio expansion without making every page look identical.
5. **Fast and accessible.** Semantic HTML, keyboard navigation, sufficient contrast, optimized assets, and static rendering are first-class constraints.

---

## 2. Color Palette

Colors are defined as HEX values with Tailwind CSS v4 custom property names. The palette uses a slate-based neutral system with a single blue accent for technical precision and trust.

All foreground/background combinations below meet WCAG AA requirements: 4.5:1 for normal text, 3:1 for large text and UI components.

### Primary

| Name | HEX | Usage | Contrast on White |
|---|---|---|---|
| `primary-900` | `#0F172A` | Primary text, headings, navigation active states | 17.1:1 (AAA) |
| `primary-600` | `#2563EB` | Primary links, primary buttons, focus rings | 5.1:1 (AA) |

### Secondary

| Name | HEX | Usage | Contrast on White |
|---|---|---|---|
| `secondary-600` | `#475569` | Secondary text, captions, disabled states | 7.1:1 (AA) |
| `secondary-500` | `#64748B` | Muted text, borders, dividers (UI components) | 4.6:1 (AA) |

### Neutral

| Name | HEX | Usage | Contrast on White |
|---|---|---|---|
| `neutral-950` | `#020617` | Dark mode background | N/A (background) |
| `neutral-900` | `#0F172A` | Dark mode primary text | N/A (background) |
| `neutral-800` | `#1E293B` | Body text, secondary headings | 13.4:1 (AAA) |
| `neutral-50` | `#F8FAFC` | Light mode section backgrounds | N/A (background) |
| `neutral-white` | `#FFFFFF` | Light mode background, card surfaces | N/A (background) |

### Status Colors (for product status badges — UI components only)

Status badges are UI components but contain normal-sized text, so they must meet WCAG AA normal-text contrast of 4.5:1. Dark text (`#0F172A`) is used on light backgrounds (green, amber); white text (`#FFFFFF`) is used on dark backgrounds (slate).

| Name | Background HEX | Foreground HEX | Usage | Contrast |
|---|---|---|---|---|
| `status-available` | `#16A34A` | `#0F172A` | Product status: Available | 5.42:1 (normal text AA) |
| `status-preview` | `#D97706` | `#0F172A` | Product status: Preview / Beta | 5.60:1 (normal text AA) |
| `status-dev` | `#64748B` | `#FFFFFF` | Product status: In Development | 4.76:1 (normal text AA) |

### Contrast Verification Table

| Foreground | Background | Calculated Ratio | Intended Usage | WCAG Result |
|---|---|---|---|---|
| `#0F172A` | `#FFFFFF` | 17.1:1 | Headings, primary text | Pass (AAA) |
| `#1E293B` | `#FFFFFF` | 13.4:1 | Body text | Pass (AAA) |
| `#475569` | `#FFFFFF` | 7.1:1 | Muted/secondary text | Pass (AA) |
| `#2563EB` | `#FFFFFF` | 5.1:1 | Links, primary buttons | Pass (AA) |
| `#64748B` | `#FFFFFF` | 4.6:1 | Borders, dividers, small text | Pass (AA) |
| `#FFFFFF` | `#020617` | 20.1:1 | Dark theme primary text | Pass (AAA) |
| `#E2E8F0` | `#020617` | 16.3:1 | Dark theme body text | Pass (AAA) |
| `#60A5FA` | `#020617` | 8.0:1 | Dark theme links | Pass (AA) |
| `#0F172A` | `#16A34A` | 5.42:1 | Status badge text (Available) | Pass (normal text AA) |
| `#0F172A` | `#D97706` | 5.60:1 | Status badge text (Preview) | Pass (normal text AA) |
| `#FFFFFF` | `#64748B` | 4.76:1 | Status badge text (In Development) | Pass (normal text AA) |
| `#64748B` | `#F8FAFC` | 4.4:1 | Section dividers | Pass (UI component AA) |

### Usage Guidelines

- Primary blue (`#2563EB`) is reserved for interactive elements (links, buttons, focus indicators) only.
- Neutral grays carry all structural and typographic weight.
- Status colors appear only on product status badges and labels (UI components).
- No gradients, no decorative color effects, no brand-exclusive rainbow or multi-color schemes.
- Status badges use white text on colored backgrounds; text is short and treated as UI components (3:1 requirement met).

---

## 3. Light/Dark Theme Recommendation

### Approved Approach: Light theme default, dark theme supported via `prefers-color-scheme`

**Light theme (default):** Background `#FFFFFF`, text `#1E293B`
**Dark theme:** Background `#020617`, text `#E2E8F0`

### Implementation

- Theme follows `prefers-color-scheme` media query automatically.
- **No manual theme toggle in the initial release.** This keeps the interface simple and avoids adding persistent state management (`localStorage`) that is not required for a static marketing website.
- The color architecture uses Tailwind CSS v4 custom properties (`--color-background`, `--color-foreground`, etc.) so a manual override can be added later without redesigning components.
- All color values referenced through CSS variables so theme switching requires no component changes.

---

## 4. Typography and Font Recommendations

### Font Selection

| Role | Font | Source | License | Rationale |
|---|---|---|---|---|
| Body + Headings | Geist Sans | Google Fonts | SIL Open Font License | Geometric sans-serif with technical character, excellent readability at small sizes, already configured in the project |
| Code + Technical data | Geist Mono | Google Fonts | SIL Open Font License | Monospace counterpart to Geist Sans, ideal for product names, version strings, code snippets, CLI output |

Both fonts are free, open source, and already integrated into `layout.tsx` via `next/font/google` with automatic self-hosting. No paid fonts are required.

### Typographic Scale

| Element | Size | Weight | Line Height | Usage |
|---|---|---|---|---|
| `h1` | 2.25rem (36px) | 600 (semibold) | 1.25 | Page-level headings |
| `h2` | 1.875rem (30px) | 600 (semibold) | 1.33 | Section headings |
| `h3` | 1.5rem (24px) | 600 (semibold) | 1.5 | Subsection headings |
| Body | 1rem (16px) | 400 (regular) | 1.75 | Paragraph text |
| Small | 0.875rem (14px) | 400 (regular) | 1.5 | Captions, metadata, status labels |
| Code | 0.875rem (14px) | 400 (regular) | 1.6 | Inline code, monospace text |

### Language Support

Geist Sans and Geist Mono support Latin script with broad language coverage. No additional language support is required for the initial English-only release.

---

## 5. Spacing and Content-Width Guidelines

### Spacing Scale

Uses Tailwind's default spacing scale (based on 0.25rem = 4px):

| Token | Value | Usage |
|---|---|---|
| `space-1` | 0.25rem (4px) | Tight spacing between related elements |
| `space-2` | 0.5rem (8px) | Component internal padding |
| `space-3` | 0.75rem (12px) | Element gaps within cards |
| `space-4` | 1rem (16px) | Standard section padding, button padding |
| `space-6` | 1.5rem (24px) | Section margins, card padding |
| `space-8` | 2rem (32px) | Major section spacing |
| `space-12` | 3rem (48px) | Page-level section separation |
| `space-16` | 4rem (64px) | Hero or major breakpoint spacing |

### Content Width

| Context | Max Width | Usage |
|---|---|---|
| Reading content | 42rem (672px) | Optimal line length for prose (45–75 characters) |
| Page container | 80rem (1280px) | Maximum page width on large screens |
| Full-bleed sections | 100% | Hero sections, full-width backgrounds |

Content should be centered with generous side margins on desktop. Narrower containers improve readability for technical documentation and product descriptions.

---

## 6. Header, Navigation, and Footer Visual Direction

### Header

- Height: 4rem (64px), fixed or static at top
- Background: transparent on light, `neutral-950` on dark
- Left: BitWrite wordmark (text-based, no logo mark required initially)
- Right: Primary navigation links (Home, Products, About, Contact)
- Border-bottom: 1px `secondary-500` (light) / `secondary-600` (dark)
- Font: Geist Sans, semibold for wordmark, regular for navigation
- Mobile: hamburger menu overlay (same colors, stacked links)

### Logo Extensibility

The header and footer reserve a fixed-width area for the wordmark. The layout is designed to accommodate a future SVG or image-based logo mark without redesigning the layout:

- The wordmark container has a defined maximum width and height.
- If an SVG logo replaces the text wordmark, it scales within the same container bounds.
- No layout assumptions depend on the wordmark being a specific text length or wrapping behavior.

### Navigation

- Links: `neutral-800` (light) / `neutral-200` (dark), `primary-600` on hover/focus
- Active link: `primary-600` text with 2px `primary-600` underline
- Focus ring: 2px `primary-600` with 2px offset
- No dropdowns or mega-menus in the initial release (flat structure only)

### Footer

- Background: `neutral-50` (light) / `neutral-950` (dark)
- Border-top: 1px `secondary-500` (light) / `secondary-600` (dark)
- Three columns: BitWrite wordmark + tagline, navigation links, contact/social
- Text: `secondary-600` (light) / `secondary-500` (dark), small size (0.875rem)
- Links: `primary-600` (light) / `#60A5FA` (dark)

---

## 7. Button, Card, Link, and Interaction Styles

### Buttons

| Variant | Background | Text | Border | Usage |
|---|---|---|---|---|
| Primary | `primary-600` (`#2563EB`) | White | None | Primary CTAs |
| Secondary | Transparent | `primary-600` | 1px `primary-600` | Secondary actions |
| Ghost | Transparent | `secondary-600` | None | Tertiary actions |

- Padding: 0.75rem 1.5rem (space-3 + space-6)
- Border radius: 0.375rem (6px) — subtle, technical
- Font: Geist Sans, 0.875rem, 500 (medium)
- Hover: opacity 0.9 (primary), background `neutral-50` (secondary/ghost)
- Focus: 2px `primary-600` ring, 2px offset
- Disabled: `secondary-500` background/text, cursor not-allowed

### Cards

- Background: `neutral-white` (light) / `neutral-900` (dark)
- Border: 1px `secondary-500` (light) / `secondary-600` (dark)
- Border radius: 0.5rem (8px)
- Padding: 1.5rem (space-6)
- Shadow: None in initial release (flat design, no decorative shadows)
- Hover: Border color shifts to `primary-600` (subtle)

### Links

- Color: `primary-600` (light) / `#60A5FA` (dark)
- Underline: None by default, underline on hover
- Focus: 2px `primary-600` ring
- External links: Text suffix "(external)" or small SVG icon

### Interaction States

- Hover states are subtle (color shift or opacity, no transforms or animations)
- Focus states are clearly visible (2px ring) for keyboard accessibility
- No entrance animations, no hover lifts, no parallax effects

---

## 8. Homepage Visual Direction

### Layout

```
[Header]
[Hero section — centered, max 42rem]
  - BitWrite wordmark
  - Heading: what BitWrite builds and the engineering problems addressed
  - Short supporting paragraph (no slogans, no empty marketing claims)
  - Primary button: "View Products"
[Product highlights — responsive grid, 1-3 columns]
  - Product cards: name, summary, status badge, link to detail page
[About summary]
  - Brief company/engineering focus statement
[Footer]
```

### Hero Content Direction

The hero must communicate what BitWrite builds and the engineering problems its products address. It must avoid:

- Generic marketing statements ("Transform your business," "Unlock potential")
- Empty slogans without substance
- Invented product capabilities or claims

The hero heading should reference BitWrite's positioning from the platform specification ("Engineering Reliable Software Platforms") and the types of products BitWrite delivers (developer-oriented products and infrastructure solutions).

### Visual Tone

- Minimal hero: no illustrations, no gradients, no decorative graphics
- Typography carries the visual weight (large headings, careful spacing)
- Product cards use the card style defined above with status badges
- Ample whitespace between sections (space-12 minimum)

---

## 9. Product Overview and Product Detail Page Direction

### Product Overview Page

- Page heading: "Products" (h1)
- Introductory paragraph: one or two sentences about BitWrite's product portfolio
- Product grid: responsive (1 column mobile, 2 columns tablet, 3 columns desktop)
- **Variable product count:** The grid accommodates any number of products from zero to many. No assumption of exactly three products.
- Each product card:
  - Product name (h3, `primary-900`)
  - Short summary (body, `secondary-600`)
  - Status badge (small, colored by status)
  - Link to product detail page
  - Optional: documentation link (only if available)
  - Optional: repository link (only if public and approved)
  - Optional: external product link (only if available)
- Empty state: message if no products are published

### Product Detail Page

- Page heading: Product name (h1)
- Breadcrumbs: Home > Products > Product Name
- Status badge near heading
- Description (body, full width)
- Key capabilities (bulleted list, optional)
- Links section: Documentation, Source Repository, Product Website (external links, only where available)
- Related products (variable count, horizontal scroll on mobile)

### Visual Consistency

- Product pages reuse the same card components, typography scale, and spacing as the homepage
- No custom illustrations per product (status badges and typography differentiate products)
- Missing optional fields (documentation, repository, external links) are omitted gracefully — no placeholder text or broken links

---

## 10. Responsive Behavior

### Breakpoints (Tailwind defaults)

| Breakpoint | Min Width | Usage |
|---|---|---|
| `sm` | 640px | Small phones in landscape |
| `md` | 768px | Tablets |
| `lg` | 1024px | Small laptops |
| `xl` | 1280px | Desktops |

### Layout Adaptation

| Element | Mobile (< 768px) | Tablet/Desktop (≥ 768px) |
|---|---|---|
| Header navigation | Hamburger menu overlay | Horizontal link row |
| Product grid | 1 column | 2–3 columns |
| Content width | Full width with space-4 side padding | Centered, max 80rem |
| Typography | h1: 2rem, body: 1rem | h1: 2.25rem, body: 1rem |
| Buttons | Full width or stacked | Inline, auto width |

Touch targets: minimum 44px × 44px for all interactive elements.

---

## 11. Accessibility Considerations

### Contrast Ratios (WCAG AA minimum)

See Section 2 for the complete contrast verification table. All normal text meets 4.5:1 minimum. All UI components meet 3:1 minimum.

### Keyboard Navigation

- All interactive elements reachable via Tab
- Visible focus indicator (2px `primary-600` ring, 2px offset)
- Logical tab order following document structure
- Skip-to-content link (visually hidden, visible on focus)

### Semantic HTML

- `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` landmarks
- Headings in logical order (h1 → h2 → h3, no skipped levels)
- Buttons use `<button>`, links use `<a>`
- Images include descriptive `alt` text or `aria-hidden="true"` if decorative
- Status badges include `aria-label` or visible text (no color-only meaning)

### Motion

- Respect `prefers-reduced-motion`: no animations when user requests reduced motion
- No auto-playing carousels, no blinking content

---

## 12. Recommended Visual References

| Reference | Type | Why Relevant |
|---|---|---|
| Stripe (stripe.com) | Corporate/technical website | Clean typography, generous whitespace, developer-focused, blue accent on neutral background |
| Tailwind CSS (tailwindcss.com) | Documentation website | Demonstrates effective use of slate/neutral palette with blue accent, excellent information density for technical audiences |
| Vercel (vercel.com) | Developer platform | Dark/light theme support, clean product presentation, minimal hero sections |
| Linear (linear.app) | Product website | Precise spacing, technical credibility, restrained use of color |

None of these should be copied directly; they serve as reference points for the visual principles defined above.

---

## Implementation Guidance for BW-WEB-008

When implementing the visual foundation (BW-WEB-008), the following Tailwind CSS v4 configuration should be added to `globals.css` or a dedicated CSS file:

```css
@import "tailwindcss";

@theme {
  --color-primary-900: #0F172A;
  --color-primary-600: #2563EB;
  --color-secondary-600: #475569;
  --color-secondary-500: #64748B;
  --color-neutral-950: #020617;
  --color-neutral-900: #0F172A;
  --color-neutral-800: #1E293B;
  --color-neutral-50: #F8FAFC;
  --color-neutral-white: #FFFFFF;
  --color-status-available: #16A34A;
  --color-status-preview: #D97706;
  --color-status-dev: #64748B;
}
```

Font sizes, spacing, and border-radius should use Tailwind's existing scale where possible to avoid introducing new design tokens.

---

## Design Decisions

### Approved Decisions

1. **Engineering-focused, professional, minimal visual identity** — approved
2. **Geist Sans and Geist Mono** — approved, already configured in `layout.tsx`
3. **Slate-based neutral palette with blue accents** — approved, with corrected HEX values for WCAG AA compliance
4. **Light theme as default** — approved
5. **Dark theme support via `prefers-color-scheme`** — approved, no manual toggle
6. **Shared visual language across product pages** — approved
7. **Responsive, accessible, SEO-friendly design** — approved
8. **Text-based BitWrite wordmark for initial release** — approved
9. **No decorative gradients, excessive shadows, or unnecessary animations** — approved

### Deferred / Future Considerations

1. **Manual theme toggle** — deferred. Not required for initial release; color architecture is extensible for future override via `localStorage`.
2. **SVG/image-based logo** — deferred. Header/footer structure accommodates a future logo without layout changes.
3. **Manual theme override (`localStorage`)** — deferred. Extensible but not implemented in initial release.
4. **Status color mapping** — needs product owner confirmation against status definitions (Available, Preview, In Development).

---

## Files Created or Modified

| File | Action |
|---|---|
| `docs/design/VISUAL_DIRECTION.md` | Updated (refined version) |

No application code was modified. No GitHub Issues were updated (per task restrictions).

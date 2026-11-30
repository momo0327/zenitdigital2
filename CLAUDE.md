# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16 company website for Zenit Digital built with React 19, TypeScript, and Tailwind CSS 4. The project uses the App Router architecture and includes animated UI components with GSAP.

## Tech Stack

- **Framework**: Next.js 16 with Turbopack (deployed with OpenNext on Cloudflare Workers)
- **React**: 19.3.1
- **TypeScript**: 5.x (strict mode enabled)
- **Styling**: Tailwind CSS 4 with PostCSS
- **Animation**: GSAP 3.13.0
- **Icons**: lucide-react
- **Fonts**: Geist Sans, Geist Mono (via next/font)

## Common Commands

```bash
# Development
npm run dev          # Start development server with Turbopack

# Build & Deploy
npm run build        # Build for production with Turbopack
npm start           # Start production server
npm run deploy      # Build and deploy to Cloudflare by hand (pushes to main deploy via .github/workflows/deploy.yml)

# Code Quality
npm run lint        # Run ESLint (configured with Next.js ESLint rules)
```

## Project Architecture

### Directory Structure
```
app/
├── components/          # Shared React components
│   ├── StaggeredMenu/  # Complex animated menu (modular structure)
│   ├── sections/       # Reusable page sections
│   └── ui/            # Base UI components (Skeleton, Images, etc.)
├── constants/          # Centralized configuration and content
│   ├── content.ts     # Marketing copy, company info, CTA text
│   ├── navigation.ts  # All navigation items and menu structures
│   ├── seo.ts        # SEO metadata and schema
│   └── theme.ts      # Brand colors and theme tokens
├── hooks/             # Custom React hooks
├── utils/             # Utility functions (GSAP helpers, image utils)
├── [page-routes]/     # Route-specific pages (WebDev, MobileDev, etc.)
└── globals.css       # Global styles with CSS variables
```

### App Router Pages
- `app/page.tsx` - Homepage
- `app/layout.tsx` - Root layout with fonts, SEO and the legacy navbar switcher. There is no cookie banner: the site sets no cookies and has no tracking; add one with any analytics.
- `app/about/page.tsx` - About page
- `app/WebDev/`, `app/MobileDev/`, `app/FullstackDev/`, `app/AIDev/` - Service pages
- `app/work/page.tsx` - Portfolio page
- `app/services/page.tsx` - Services overview
- `next.config.ts` redirects `/zenit/*`, `/ContactPage` and `/faqs` to the Zenia pages
- `app/privacy/page.tsx`, `app/terms/page.tsx` - Legal pages
- `app/sitemap.ts`, `app/robots.ts` - SEO configuration files

### Component Organization

**Base Components**
- `navbar.tsx` - Main navigation with StaggeredMenu integration
- `Footer.tsx` - Site footer with company info and navigation
- `ContactForm.tsx` - Contact form with validation

**Layout Components**
- `header.tsx`, `subHeader.tsx`, `ReversedHeader.tsx`, `triHeader.tsx` - Various header layouts
- `sections/PageHeader.tsx` - Standardized page header component
- `sections/ServiceCard.tsx` - Service card component

**Feature Components**
- `FeaturesGrid.tsx` - Feature display grid
- `HelpGrid.tsx` - Help/support grid section
- `selectedWorks.tsx` - Portfolio/case studies section
- `Achievments.tsx` - Achievement stats display
- `Faq.tsx` - FAQ accordion component
- `Steps.tsx` - Process steps component

**CTA Components**
- `Cta.tsx`, `GreenCta.tsx` - Call-to-action components

**UI Components** (`app/components/ui/`)
- `Skeleton.tsx` - Loading skeleton component
- `PageSkeletons.tsx` - Page-specific loading states
- `OptimizedImage.tsx` - Image component with optimization
- `ResponsiveImage.tsx` - Responsive image handling
- `FadeInOnScroll.tsx` - Scroll-based animation wrapper

**Page-Specific Components**
- `WebDevPageComponents/` - Web development page components
- `MobiledevPageComponents/` - Mobile development page components
- `FullstackDevPageComponents/` - Fullstack development page components

### StaggeredMenu Architecture

The `StaggeredMenu` component is a sophisticated animated navigation menu with modular architecture:

**Structure:**
- `index.tsx` - Main component orchestrating animations and state
- `StaggeredMenuHeader.tsx` - Logo and toggle button
- `StaggeredMenuPanel.tsx` - Menu panel with navigation items
- `StaggeredMenuToggle.tsx` - Toggle button component
- `StaggeredMenu.types.ts` - TypeScript type definitions
- `StaggeredMenu.constants.ts` - Default configuration values

**Animation Hooks** (`animations/`):
- `useMenuAnimations.ts` - Panel open/close animations
- `useIconAnimation.ts` - Toggle icon rotation animations
- `useTextAnimation.ts` - Text cycling animations
- `useColorAnimation.ts` - Color transition effects

**Key Features:**
- GSAP-powered timeline animations with stagger effects
- Accessibility support (reduced motion, keyboard navigation)
- Position configuration (left/right)
- Customizable gradient backgrounds
- Social links integration
- Mobile-responsive full-screen overlay

### Constants Architecture

Centralized configuration files in `app/constants/`:

**content.ts** - Single source of truth for all copy:
- `COMPANY` - Company information (name, contact, address)
- `MARKETING_COPY` - Reusable taglines and marketing text
- `SERVICES` - Service page content (web, mobile, fullstack)
- `CTA` - Call-to-action button labels
- `FOOTER` - Footer content and links
- `FEATURES` - Feature grid content
- `PORTFOLIO_ITEMS` - Portfolio case studies
- `FAQ_ITEMS` - FAQ questions and answers
- `CONTACT_FORM` - Form labels and validation messages

**navigation.ts** - All navigation structures:
- `MAIN_NAV_ITEMS` - Primary navigation
- `CENTER_NAV_ITEMS` - Center navigation items
- `SERVICES_NAV` - Service navigation with descriptions
- `SOCIAL_LINKS` - Social media links
- `FOOTER_NAV` - Footer navigation structure
- `MOBILE_MENU_ITEMS` - Mobile-specific navigation

**theme.ts** - Brand colors and design tokens:
- `BRAND_COLORS` - Primary brand color palette
- Theme-related constants

**seo.ts** - SEO metadata and structured data:
- `DEFAULT_METADATA` - Default Next.js metadata
- `LOCAL_BUSINESS_SCHEMA` - JSON-LD schema for Swedish market SEO

### Custom Hooks System

Comprehensive set of custom React hooks in `app/hooks/`:

**Image Optimization:**
- `useOptimizedImage` - Image optimization utilities
- `useBlurDataURL` - Generate blur placeholder data URLs
- `useProgressiveImage` - Progressive image loading
- `useImagePreload` - Preload images for faster display

**UI Interaction:**
- `useOnClickOutside` - Detect clicks outside an element
- `useDragScroll` - Drag-to-scroll functionality

**Performance:**
- `useDebounce` - Debounce values
- `useThrottle` - Throttle function calls
- `useIntersectionObserver` - Observe element visibility

**Responsive Design:**
- `useMediaQuery` - Match media queries
- `useBreakpoint` - Get current breakpoint
- `useWindowSize` - Track window dimensions
- `useWindowSizeDebounced` - Debounced window size

**State Management:**
- `useLocalStorage` - Persist state to localStorage
- `usePrevious` - Track previous value
- `usePageVisibility` - Detect when tab is visible

**Accessibility:**
- `usePrefersReducedMotion` - Respect user motion preferences

### Utility Functions

**gsapHelpers.ts** - GSAP animation utilities:
- `getOffscreenValue()` - Calculate off-screen positioning
- `killTweens()` - Clean up GSAP animations
- `CSSCustomProperties` type for CSS custom properties

**image.ts** - Image processing utilities

## Key Technical Details

### TypeScript Configuration
- Target: ES2017
- Strict mode enabled
- Path alias: `@/*` maps to root directory
- Module resolution: bundler (optimized for Next.js)

### Client Components
Components using hooks or browser APIs must include `'use client'` directive:
- Navigation components (navbar, StaggeredMenu)
- Interactive components (ContactForm)
- Animation components (FadeInOnScroll)

### GSAP Animation Patterns
- Use `useLayoutEffect` for DOM-dependent GSAP setup
- Always create cleanup functions with `gsap.context().revert()`
- Use refs for DOM elements, never query selectors directly in effects
- Respect `prefersReducedMotion` for accessibility
- Pause animations when page visibility changes

### Content Management
- All text content should be added to `app/constants/content.ts`
- All navigation items should be defined in `app/constants/navigation.ts`
- This ensures consistency and makes updates easy
- Import from `@/app/constants` or `@/constants` using the path alias

### Styling Approach
- Tailwind CSS 4 for styling (configured via PostCSS)
- CSS variables for theming in `globals.css`
- Dark mode support via `prefers-color-scheme`
- Antonio font for headings (custom), Geist for body text
- Responsive breakpoints: mobile (640px), tablet (768px), desktop (1024px)

### SEO & Performance
- Metadata exported from page components using Next.js Metadata API. Build every
  page's metadata with `pageMetadata(title, description, path)` from
  `app/constants/seo.ts`: it sets the page's own canonical, og:url, share image and
  Twitter card. The root sets no canonical, so a page without one has none, and a
  page's `openGraph` replaces the parent's entirely, image included.
- LocalBusiness + WebSite JSON-LD in `app/layout.tsx`. Render JSON-LD with a plain
  `<script type="application/ld+json">`, never `next/script`: that injects it with
  JavaScript, so it is missing from the HTML that crawlers read.
- `/llms.txt` (`app/llms.txt/route.ts`) summarises the site for AI assistants; update it
  when pages or services change.
- Loading states with Skeleton components
- Image optimization with custom hooks and Next.js Image
- `robots.ts` and `sitemap.ts` for search engine configuration

### Error Handling
- `error.tsx` - Route-level error boundary
- `global-error.tsx` - Global error boundary
- `not-found.tsx` - 404 page (Zenia-styled, rendered inside `ZeniaShell`, as is `error.tsx`)

## Development Workflow

1. **Adding New Content**: Update constants files first, then use them in components
2. **Creating New Pages**: Follow App Router conventions, add metadata, include loading/error states
3. **New Components**: Place in appropriate directory (components/, sections/, ui/)
4. **Animations**: Use existing GSAP hooks or create new ones following established patterns
5. **Styling**: Use Tailwind classes, refer to theme constants for colors
6. **Navigation**: Add new routes to navigation constants, update StaggeredMenu items

## Important Notes

- Turbopack is enabled for faster builds and dev server (--turbopack flag)
- All component imports use path alias `@/app/...` or relative paths
- Image assets are in `/public` directory
- The project uses App Router, not Pages Router
- SEO is configured for Swedish market (Göteborg office location)
- Company contact: hello@zeniadigital.se

---

# The Zenia site (ported Vite site) — now the primary site

The Zenia site is the **primary site and owns the root routes**. It was built
separately in a Vite + React project and ported here. It does **not** share
components, CSS or conventions with the Zenit Digital site described above,
whose remaining pages are listed under "Changes made to the legacy site".

## Where it lives

| What | Path |
|---|---|
| Routes | `app/page.jsx`, `app/about/`, `app/contact/`, `app/portal/`, `app/services/`, `app/work/` |
| Components, CSS, data | `zenia/` (project root — this repo has no `src/`) |
| Assets | `public/zenia/` (28 files) |
| Shared chrome | `zenia/ZeniaShell.jsx` — header, mobile menu, footer, dialogs |

Live at `/`, `/about`, `/contact`, `/portal`, `/services`, `/work`.

The route `page.jsx` files are client components, so they cannot export
`metadata`. Each route's metadata lives in a sibling `layout.tsx` instead; the
homepage body is `zenia/ZeniaHome.jsx`, wrapped by a server `app/page.jsx`.
Without per-route metadata a page inherits the root `canonical` (the homepage).

The former Zenit Digital homepage, about, services and work pages, `/ContactPage`
and `/faqs` were removed; `next.config.ts` redirects them (permanently) to the
matching Zenia page. The legacy `/AIDev`, `/WebDev`, `/MobileDev`, `/FullstackDev`,
`/privacy` and `/terms` remain, in the old design, and link to the Zenia routes.

Asset paths stay under `/zenia/...` and `/zenia-services/...` — those are
`public/` directories, not routes, so they did not change.

## Conventions — deliberately different from the main site

- **Project content lives in `zenia/constants/projects.js`**, not in components:
  every project's copy (case study, slider, card tagline, interface-board
  heading and caption) and its images (case, slider, card, board). Which
  projects appear where is set there too: `sliderKeys`, `homeCaseKeys`,
  `workKeys`. Components only hold layout and the mock-UI markup inside boards.

- **Plain `.jsx`, not TypeScript.** Converting was declined to avoid visual drift.
- **Hand-written CSS, not Tailwind.** Three global files imported by `ZeniaShell`:
  `zenia/styles.css` (~5000 lines), `hero-cards.css`, `modo.css`.
- **Namespaced** (`zenia/`, `public/zenia/`) because `ContactForm` collides with
  `app/components/`, and to guarantee the two sites can't affect each other.
- The CSS is global. It loads on the routes `ZeniaShell` renders, but rendering
  these components inside a legacy page would leak styles.

## Changes made to the legacy site

`app/components/NavbarSwitcher.tsx` — the root layout mounts this instead of the
legacy navbar. It is opt-in: the navbar renders only on the routes listed in
`LEGACY_NAVBAR_ROUTES`. **A new legacy route must be added there** or it renders
with no navbar.

The Manrope preloads that lived in `app/zenia/layout.tsx` moved into the `<head>`
of `app/layout.tsx` when that layout was removed.

## Porting rules (if syncing from the Vite project again)

The source of truth is `~/Downloads/zenia-react-vite`. Five transforms are needed
on every file copied across:

1. `"use client"` at the top — nearly everything uses hooks or DOM APIs.
2. `react-router-dom` → `next/link`: `<Link to=` → `<Link href=`,
   `useLocation().pathname` → `usePathname()`.
3. Asset paths → `/zenia/...` absolute. Relative `assets/...` breaks on nested routes.
4. Internal links point at root paths (`/about`, `/services`, `/portal`). In-page
   anchors must be root-absolute (`/#cases`, not `#cases`) — the footer, logo and
   mobile menu render on sub-pages too, where a bare `#hash` would not navigate.
5. Guard browser APIs — see below.

## SSR/hydration fixes (do not regress these)

The Vite original was client-only, so these only surface under Next:

- `zenia/hooks.js` — `useMediaQuery` and `usePageVisible` start from the
  server's value (`false` / `true`) and read `window`/`document` only in
  `useEffect`. Reading them in the `useState` initialiser causes a hydration
  mismatch (e.g. for visitors with reduced motion on).
- Refs can be `null` during hydration or route changes. Guarded in:
  `Testimonials.jsx` (`measure()` called `getComputedStyle(null)`),
  plus `observer.observe()` in `Testimonials.jsx` and `Sections.jsx`.

## Known issues

- **Illustrative testimonials** — the homepage testimonials (`zenia/components/Testimonials.jsx`)
  are invented quotes for the concept projects. Keep the line under the heading that
  says so ("Illustrative testimonials from our concept projects."); replace them
  with real client quotes when there are some. The homepage stats row in
  `Statement.jsx` is live; its figures were confirmed by the owner on 2026-10-13.
- **Concept work** — every case study except Cal Your Friends and ShelfWise is a
  concept, labelled "Concept" on the hero, the homepage cards and `/work`. A
  project's `label` replaces it ("Internal" for those two, which Zenia owns;
  their `url` shows as a "Live site" link in the case study).
  The homepage (hero slider and case grid) keeps the original design's projects;
  Cal Your Friends and ShelfWise appear only on `/work` and in their case studies.
  The Hemma, Relay, Form and Atlas cards (homepage and `/work`) use the original
  design's images (`project-6/4/3/1.webp`), kept at the owner's request on
  2026-10-13; they are third-party product screenshots. As in the original, Atlas's
  case study photo (`service-stack.webp`) shows the Relay mockups and Atlas has no
  interface board; the other case studies use Zenia's own mockups.
- **Placeholder copy** — the About/Services page body text is invented and needs
  real content.
- **X link on `/contact` is `#`** — kept to match the design until there is an account.

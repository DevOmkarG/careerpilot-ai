# CareerPilot AI: Premium UI Redesign Brief

You are redesigning my full-stack project "CareerPilot AI" (AI resume analyzer SaaS for India, US and UK users). Stack: React (Vite) + Tailwind + FastAPI + MongoDB Atlas + Google Gemini.

## SAFETY LOCK (highest priority, overrides everything below)

- This is a UI-only task. You may modify ONLY frontend source files: the src/ folder of the frontend app, its index.html, tailwind/postcss/vite config for styling, and the frontend package.json to add the 4 allowed packages.
- NEVER touch: backend/, any Python or FastAPI file, any .env file, Dockerfiles, docker-compose, CI/CD workflows, database code or scripts, API base URLs, axios/fetch endpoint paths, request/response shapes, auth logic, token handling, route paths.
- NEVER run destructive commands: rm -rf, git reset --hard, git push --force, git clean, dropping or seeding databases, deleting files outside the frontend src/. Do not push to remote. Do not commit secrets or .env files.
- First command: run `git status`. If the working tree is not clean, STOP and tell me. Otherwise create and switch to a new branch: `git checkout -b redesign/premium-ui`. Never work on main.
- Before deleting or renaming any file, search the codebase to make sure nothing imports it. Prefer editing over deleting.
- If a UI change would require a logic or API change, do NOT make it. Skip it and list it in the final report.
- After each phase, run `npm run build`. If the build breaks and you cannot fix it within the UI layer, revert that phase's changes with `git checkout` on the changed files and report it.
- Do not ask me questions mid-way. Make sensible decisions and note them in the final report.

## GOAL

Make the ENTIRE frontend feel like one premium, hand-crafted product with a single consistent design language. Not just the home page. Every page, component, form, modal, table, dashboard, auth page, pricing page, mock interview page, campus/placement officer pages, navbar, sidebar and footer must share the same fonts, colours, spacing, radius, shadows and motion.

## DESIGN REFERENCE (read this first)

Open `/design-reference/home-prototype.html`. It is the approved visual target for the home page. Read its CSS variables, typography, layout, hero, ticker, how-it-works, dark mock-interview section, pricing cards, CTA and footer, and its JS (scroll reveal, score counter, typing animation). If `/design-reference/careerpilot-preview.mp4` exists, use it to understand the motion. Recreate this look in React components. Do not paste the HTML as is.

## HARD CONSTRAINTS

- Keep ALL existing real copy and features. Do not invent statistics, user counts, testimonials, company logos or fake claims. Any demo data must be clearly labelled "Sample".
- No new dependencies except: framer-motion, @fontsource/instrument-serif, @fontsource/geist-sans, @fontsource/geist-mono. No three.js, no animation libraries, no UI kits.
- Commit after each phase with a clear message (on the redesign/premium-ui branch).

## DESIGN TOKENS (single source of truth)

Colours:
- paper `#f6f4ee` (page background)
- paper-2 `#efece3` (alt sections, subtle fills)
- ink `#0d1626` (primary text, dark sections, primary buttons)
- ink-2 `#2a3447` (secondary text)
- muted `#5d6676`
- line `#e0dccf` (borders, dividers)
- blue `#1f56f0` (brand accent, primary CTA)
- blue-ink `#143bb3` (eyebrow labels, links)
- amber `#e9a526` (warnings, weak points)
- green `#1f9d63` (success, strong points)
- white `#ffffff` (cards)

Fonts (load via @fontsource, imported once in main.jsx, NO Google Fonts CDN):
- Display/serif: "Instrument Serif" (400 and 400 italic) for page titles, section headings, big numbers (scores, prices, stats).
- UI/sans: "Geist" (400, 500, 600) for body, buttons, forms, tables, nav, everything else.
- Mono: "Geist Mono" (400, 500) for small uppercase eyebrow labels with letter-spacing 0.08em.
- Dense data UI (tables, forms, sidebars) uses Geist only. Serif is for headings and big numbers.

Shape: cards radius 18px, inputs radius 12px, buttons fully pill-shaped, 1px line borders, shadows soft and low-opacity (never coloured glows).

Type scale: h1 92px/0.96 serif (mobile 46px), h2 62px/1.02 serif (mobile 36px), body 16-18px Geist, eyebrow 12px mono uppercase.

Emphasis words in headings use italic serif in blue (see "next role." in the prototype).

Dark sections use ink background with a single subtle blue radial glow, white text, accent `#8fb0ff`.

## STEP-BY-STEP PLAN (do in this order, report after each phase)

### PHASE 0: AUDIT (no edits yet)
- Detect the Tailwind version (v3 tailwind.config.js vs v4 @theme in CSS) and use the correct method below.
- List every page, route, layout and shared component.
- grep the whole src for hardcoded colours (hex, rgb, Tailwind colour classes like indigo-, slate-, amber-, teal-), hardcoded font families, and leftovers from any older dark "cockpit" theme.
- Print a short plan of what will change. Then continue.

### PHASE 1: FOUNDATION
- Install the 4 packages. Import fontsource CSS once (for example `@fontsource/instrument-serif/400.css` and `400-italic.css`, `@fontsource/geist-sans/400.css` `500.css` `600.css`, `@fontsource/geist-mono/400.css` `500.css`).
- Define the tokens ONCE: as CSS variables in the global stylesheet and mapped into the Tailwind theme (colors: paper, paper-2, ink, ink-2, muted, line, brand=blue, blue-ink, amber, green; fontFamily: serif, sans, mono; borderRadius for card and input). Set body to paper background, ink text, Geist font, antialiased.
- Remove every other font import (Inter, Plus Jakarta, Google Fonts links in index.html, etc.) so the whole app uses only these three.
- Add a global reduced-motion rule that disables non-essential animation.

### PHASE 2: SHARED UI PRIMITIVES
Create or refactor reusable components in src/components/ui/ and use them everywhere instead of ad-hoc Tailwind strings:
Button (variants: dark, blue, line; pill; arrow icon slides 3px on hover), Card, Badge/Pill, Eyebrow, SectionHeader (eyebrow + serif heading), Input/Textarea/Select, Modal, Tabs, Table, Toast/Alert, Skeleton loader, EmptyState, ScoreRing (animated SVG ring with serif number), ProgressBar, Reveal (framer-motion whileInView, once, y 28 to 0, 0.9s, ease [0.2,0.7,0.2,1]).

Then refactor Navbar (sticky, paper background with blur and bottom border after scroll, logo mark in an ink rounded square with check-circle icon, thin blue scroll-progress bar), Footer and the logged-in layout/sidebar to match.

### PHASE 3: HOME PAGE
Rebuild the home page to match the prototype section by section:
1. Hero: eyebrow with green pulsing dot, 3-line serif headline with line-by-line rise animation ("Chart a clearer path to your next role."), supporting text, primary CTA "Analyze your resume — free", secondary "Log in", small line "3 free analyses. No card required." On the right: a sample resume paper in subtle 3D sway (CSS perspective, no WebGL) with a scanning beam, green/amber highlighted bullets, a "+ Docker" dashed missing-skill chip, a floating ATS score card (ring animates to 82, labelled "Sample result") and two floating note cards ("Quantify this bullet", "Missing keyword: Docker"). Faint grid background masked with a radial fade.
2. Ticker of REAL features only (ATS score, Skill-gap analysis, Job matching, Cover letters, Mock interviews, Application tracker, Campus dashboard), serif, slowly scrolling.
3. How it works: sticky left heading, 3 numbered steps with serif numerals and small pills.
4. Mock interview: dark section with a typing-animation chat card (question types, answer types, then Clarity/Structure/Relevance bars animate).
5. Pricing: keep my exact plans and prices (Free ₹0, Pro ₹499/month with "Most popular" badge, Campus Custom), hover lift, Pro card with blue border. Ensure the ₹ symbol renders in the serif font.
6. About, FAQ (accordion, smooth open/close), Blog cards, Contact/CTA band, Terms and Privacy blocks: restyle with the same tokens, keep all existing content.
7. Footer.
Keep existing navigation and anchor links working.

### PHASE 4: EVERY OTHER PAGE
Apply the same design system to ALL remaining pages: login/signup/forgot password, dashboard, resume upload and analysis result (use ScoreRing for scores, green/amber highlights for strong/weak points, skill-gap chips in the dashed-blue style), job matching, cover letter generator, mock interview flow (reuse the chat-card look), application tracker, history, profile/settings, pricing/upgrade, campus/placement officer dashboard and student tables, error and 404 pages.

Rules:
- Page titles in serif, UI in Geist, same card, border and spacing language as the home page.
- Replace old colours/fonts found in the Phase 0 audit. No page may keep a different look.
- Add loading skeletons and friendly empty states where data fetching happens.
- Keep forms, validation, API calls and state logic untouched.

## MOTION RULES
- Animate only transform and opacity. Scroll reveals run once. Durations 0.6 to 1s with the easing above.
- Subtle hover states on buttons and cards (translateY -1px to -6px). No bounce, no parallax overload, no autoplay sound, no heavy videos.
- Respect prefers-reduced-motion everywhere.

## ANTI "AI-GENERATED LOOK" RULES (important)
Do NOT use: purple or indigo gradients, gradient text, glassmorphism cards everywhere, neon glows, floating blob backgrounds beyond the single subtle one in the dark section, emoji as icons, identical three-card icon rows with gradient icon tiles, stock phrases like "Unlock the power of", "Revolutionize", "Supercharge", fake metrics, fake logos. Use asymmetry, real product visuals, generous whitespace, thin 1px lines and typographic hierarchy.

## RESPONSIVE AND QUALITY
- Mobile first. Test at 360px, 390px, 768px, 1280px, 1536px. No horizontal scroll. Tap targets at least 44px. Hero stacks cleanly on mobile (headline first, resume visual below, smaller).
- Text contrast WCAG AA. Visible focus rings (2px blue). Semantic HTML, alt text, aria-labels on icon buttons.
- Lazy-load below-the-fold media; keep the home page lightweight.

## VERIFICATION (before declaring done)
1. `npm run build` passes with no errors. Lint passes.
2. grep confirms no leftover old fonts, hardcoded old colours or Google Fonts links in src or index.html.
3. Run the dev server, open every route and screenshot at 390px and 1280px. Fix overflow, clipping, contrast and inconsistent spacing.
4. Smoke-test: login, upload a resume, view analysis, mock interview, pricing, campus dashboard still work.

## FINAL REPORT
Give me: list of files changed, new components created, any place where you were unsure and what you decided, and anything I should review manually. Also print the output of `git diff --name-only main` (use `master` if that is my branch name) so I can confirm only frontend files changed.
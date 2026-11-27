---
name: Sowmik Shovon Karmakar Portfolio
description: Nordic Engineering Blueprint & Dossier design system for a four-discipline software engineering portfolio and A4-printable web CV.
colors:
  limestone-canvas: "#f2f4f2"
  pure-plate: "#ffffff"
  mineral-muted: "#e6ebe8"
  slate-hover: "#dce3df"
  spruce-ink: "#111815"
  granite-text: "#37443f"
  weathered-ash: "#4e5d57"
  signal-cobalt: "#0f4c81"
  signal-cobalt-hover: "#0b3a63"
  ice-cobalt-tint: "#e3ecf4"
  cobalt-tint-ink: "#0b3a63"
  nordic-spruce: "#0c644e"
  spruce-status-tint: "#dff2ec"
  spruce-status-ink: "#094c3b"
  architectural-hairline: "#cfd8d3"
  control-stroke: "#6b7a74"
  basalt-canvas: "#0c1114"
  carbon-plate: "#131a1e"
  basalt-muted: "#1b242a"
  basalt-hover: "#232f37"
  frost-ink: "#eef3f1"
  pale-mineral: "#c1ccc7"
  nordic-mist: "#96a59e"
  arctic-cobalt: "#6cb4ee"
  arctic-cobalt-hover: "#8cc7f5"
  midnight-cobalt-tint: "#172b3b"
  ice-sky-ink: "#9fd2fa"
  aurora-spruce: "#4ad295"
  deep-spruce-tint: "#122d25"
  mint-spruce-ink: "#6ee7b7"
  basalt-hairline: "#243038"
  dark-control-stroke: "#5a6b75"
  dark-button-ink: "#09131c"
typography:
  display:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.2vw, 3.6rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.625rem, 2.6vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  none: "0px"
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "12px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "40px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.signal-cobalt}"
    textColor: "{colors.pure-plate}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.signal-cobalt-hover}"
  button-secondary:
    backgroundColor: "{colors.pure-plate}"
    textColor: "{colors.spruce-ink}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.slate-hover}"
  filter-pill:
    backgroundColor: "{colors.pure-plate}"
    textColor: "{colors.granite-text}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
    height: "44px"
  filter-pill-active:
    backgroundColor: "{colors.ice-cobalt-tint}"
    textColor: "{colors.cobalt-tint-ink}"
  card-surface:
    backgroundColor: "{colors.pure-plate}"
    textColor: "{colors.spruce-ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
  tag-chip:
    backgroundColor: "{colors.mineral-muted}"
    textColor: "{colors.granite-text}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
  status-badge:
    backgroundColor: "{colors.spruce-status-tint}"
    textColor: "{colors.spruce-status-ink}"
    rounded: "{rounded.sm}"
    padding: "6px 12px"
  input-field:
    backgroundColor: "{colors.limestone-canvas}"
    textColor: "{colors.spruce-ink}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
    height: "44px"
  nav-bar:
    backgroundColor: "{colors.limestone-canvas}"
    textColor: "{colors.spruce-ink}"
    height: "56px"
    padding: "0 24px"
---

# Design System: Sowmik Shovon Karmakar Portfolio

## Overview

**Creative North Star: "Nordic Engineering Blueprint & Dossier"**

This design system structures a personal engineering portfolio and web curriculum vitae as a calm, Nordic architectural dossier. Rather than relying on ambient gradients, floating glass pills, or dark-only neon accents, every view sits on a mineral canvas separated from crisp surface plates by 1px hairline rules. Both `/` and `/cv` share one visual grammar so hiring managers can scan repositories, verify technical skills, and export an A4-ready resume without visual friction.

The layout gives equal structural weight to four disciplines—Cloud & DevOps, Software Product Management, QA Test Automation, and Full-Stack & IoT—while keeping evidence intact. Screenshots and architectural diagrams sit unclipped inside inset plates, dates and counts align cleanly in tabular monospace, and high-contrast Light and Dark themes maintain clarity across desktop screening, mobile review, and print output.

**Key Characteristics:**
- Mineral Light (`#f2f4f2`) and Winter Basalt Dark (`#0c1114`) canvases paired with crisp surface plates (`#ffffff` / `#131a1e`) and 1px hairline dividers (`#cfd8d3` / `#243038`).
- Signal Cobalt (`#0f4c81` / `#6cb4ee`) dedicated exclusively to interactive focus, primary actions, active navigation, and text links, paired with Nordic Spruce (`#0c644e` / `#4ad295`) for availability and work-experience status.
- Strict typographic separation across `Schibsted Grotesk` headings, `Source Sans 3` prose (`65ch` max measure), and `JetBrains Mono` reserved strictly for stack tags, dates, counters, and domain tallies.
- Unclipped `16:10` inset screenshot plates (`object-contain`) and a sharp `4:5` portrait dossier plate (`0px` outer radius).
- Full A4 print stylesheet (`12mm 14mm` margins) that forces the Light surface palette and strips interactive navigation chrome.

## Colors

The palette pairs cool Nordic mineral neutrals with a single interactive Cobalt accent and a restrained Spruce status color across Light and Dark polarities.

### Primary
- **Signal Cobalt** (`#0f4c81` light / `#6cb4ee` dark): Governs primary filled buttons, active navigation underlines, active filter borders, text link hover states, caret color, and `2px` `:focus-visible` outlines.
- **Deep Signal Cobalt** (`#0b3a63` light / `#8cc7f5` dark): Hover fill for primary buttons and high-contrast ink inside tinted interactive badges.
- **Ice Cobalt Tint** (`#e3ecf4` light / `#172b3b` dark): Active filter pill fill (`layoutId` animated highlight), text selection background, and Education badge fill on the timeline.
- **Cobalt Tint Ink** (`#0b3a63` light / `#9fd2fa` dark): Accessible ink paired with Ice Cobalt Tint and project category badges.

### Secondary
- **Nordic Spruce** (`#0c644e` light / `#4ad295` dark): Live availability pulse dot in the hero status indicator.
- **Spruce Status Tint** (`#dff2ec` light / `#122d25` dark): Background for the hero availability badge, Experience timeline badge, and contact form success banner.
- **Spruce Status Ink** (`#094c3b` light / `#6ee7b7` dark): High-contrast foreground paired with Spruce Status Tint.

### Neutral
- **Canvas Ground** (`#f2f4f2` light / `#0c1114` dark): Page canvas (`--bg-canvas`), translucent sticky header ground (`92%` opacity), and contact input field background.
- **Surface Plate** (`#ffffff` light / `#131a1e` dark): Primary card, dossier sheet, secondary button, footer, and portrait plate background (`--bg-surface`).
- **Muted Mineral Surface** (`#e6ebe8` light / `#1b242a` dark): Inset media plate well, static skill/project tag chip background, and Independent Study timeline badge.
- **Slate Hover Surface** (`#dce3df` light / `#232f37` dark): Hover background for secondary buttons, inactive filter pills, and Discipline Matrix tiles.
- **Primary Ink** (`#111815` light / `#eef3f1` dark): Headings, active controls, skill tags, and primary body emphasis (`>= 4.5:1` contrast).
- **Secondary Text** (`#37443f` light / `#c1ccc7` dark): Body paragraphs, card descriptions, footer links, and inactive navigation items.
- **Muted Metadata Text** (`#4e5d57` light / `#96a59e` dark): Dates, domain item counts, character counter, and portrait degree line.
- **Architectural Hairline** (`#cfd8d3` light / `#243038` dark): `1px` structural borders on cards, section dividers, Discipline Matrix grid gaps, and print rules.
- **Control Stroke** (`#6b7a74` light / `#5a6b75` dark): High-visibility `1px` borders on interactive buttons, inputs, and filter controls (`>= 3:1` UI contrast).
- **Dark Primary Button Ink** (`#09131c` dark): Deep basalt foreground used on Arctic Cobalt (`#6cb4ee`) filled buttons and focus skip links in Dark mode.

### Named Rules
**The Polarity Parity Rule.** Every semantic CSS custom property (`--bg-*`, `--text-*`, `--accent-*`, `--status-*`, `--border-*`) defines an explicit Light and Dark pair in `:root` and `html.dark`; pre-hydration script injection applies `html.dark` before paint, and `@media print` resets all tokens back to Light ink on pure white (`#ffffff`).
**The Status Restraint Rule.** Spruce green (`--accent-secondary` / `--status-tint`) is reserved strictly for availability, Work/Experience classification, and form confirmation—never for decorative icons or primary CTAs.

## Typography

**Display Font:** Schibsted Grotesk (`--font-display`, `latin` and `latin-ext`, fallback `ui-sans-serif, system-ui, sans-serif`)
**Body Font:** Source Sans 3 (`--font-sans`, `latin` and `latin-ext`, fallback `ui-sans-serif, system-ui, -apple-system, sans-serif`)
**Label/Mono Font:** JetBrains Mono (`--font-mono`, `latin`, fallback `ui-monospace, SFMono-Regular, monospace`)

**Character:** Crisp Nordic geometric authority in headings paired with neutral editorial legibility in long-form copy and tabular technical precision in metadata.

### Hierarchy
- **Display** (`700`, `clamp(2.25rem, 4.2vw, 3.6rem)`, `1.06` line-height, `-0.03em` tracking): Primary hero `<h1>` only, balanced across lines with `text-balance`.
- **Headline** (`600`, `clamp(1.625rem, 2.6vw, 2.25rem)`, `1.15` line-height, `-0.025em` tracking): Major section `<h2>` headings (`mb-6 sm:mb-8`).
- **Title** (`600`, `1.25rem` / `20px` on project cards; `1.125rem` / `18px` on skill/timeline titles; `1rem` / `16px` on matrix tiles & CV headings, `1.3` line-height): Card titles, discipline headers, and wordmark (`-0.02em` tracking).
- **Body** (`400`, `1rem` / `16px` or `0.875rem` / `14px` in dense card/CV text, `1.65–1.7` line-height): Narrative paragraphs and descriptions, constrained to `max-w-[65ch]` (`72ch` for footer tech note) with `text-pretty`.
- **Label / Mono** (`400`, `0.75rem` / `12px` to `0.875rem` / `14px`, `1.4` line-height, `tabular-nums`): Technical stack chips, skill pills, timeline periods, project/skill filter tallies, CV timestamps, and character counters.

### Named Rules
**The Monospace Metadata Rule.** `JetBrains Mono` is used strictly for technology stack tags, skill items, chronological dates, domain counts, and character counters (`tabular-nums`). Navigation links, category badges, `mailto:` addresses, and prose never use monospace.

## Layout

Pages sit inside a centered single-column architectural container (`max-w-[72rem]` / `1152px` on `/`, `max-w-[56rem]` / `896px` on `/cv`) with responsive horizontal padding (`16px` mobile, `24px` `sm`, `32px` `lg`) and generous vertical section separation (`80px` mobile, `112px` `sm`, with `scroll-mt-24` anchor clearance under the `56px` sticky header).

- **Hero Split:** `1fr / 280px` asymmetric desktop grid (`lg:grid-cols-[1fr_280px]`, `gap-8 lg:gap-10`) stacking vertically below `1024px`, immediately followed (`mt-10`) by a 4-column Discipline Matrix (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`).
- **Content Grids:** Projects (`grid-cols-1 md:grid-cols-2 gap-6`) and Skills (`grid-cols-1 md:grid-cols-2 gap-5`, expanding to full width when filtered to a single domain).
- **Timeline & Contact:** Experience timeline uses a 2-column grid (`grid-cols-1 sm:grid-cols-[200px_1fr]`) with continuous `1px` top and bottom row dividers; Contact splits `lg:grid-cols-[1fr_1.35fr]` (`gap-8`).
- **Breakpoints:** `sm` (`640px`), `md` (`768px` — switches mobile menu drawer to full horizontal desktop navigation), `lg` (`1024px` — activates asymmetric hero and contact splits and 4-column Discipline Matrix).
- **A4 Print Layout (`/cv`):** `@page { size: A4; margin: 12mm 14mm; }` hides `.no-print`, `<header>`, and `<footer>`, flattens card borders and radii (`print:border-0 print:rounded-none`), and arranges competencies, featured projects, and technical skills in 2-column print grids with `break-inside: avoid`.

## Elevation & Depth

Surfaces are flat by default and establish hierarchy through canvas-to-plate contrast (`--bg-canvas` vs `--bg-surface`) and `1px` hairline borders (`--border-subtle` and `--border-control`) rather than ambient drop shadows.

- **Interactive Card Lift (`ProjectCard`):** At rest, cards have zero shadow. On hover, the border darkens to `--border-control`, the card translates `-2px` vertically (`motion-safe:hover:-translate-y-0.5`), and receives a medium elevation shadow (`box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)`).
- **Sticky Header Backdrop:** `bg-[var(--bg-canvas)]/92` paired with `backdrop-blur-sm` and a `1px` bottom `--border-subtle` rule separates scrolling content without heavy shadow drop.
- **Skip Link Elevation:** The keyboard skip-to-content link uses `focus:shadow-lg` when visible at `top-3 left-3`.

### Named Rules
**The Flat-By-Default Rule.** Static panels, timeline rows, and CV sheets carry zero box shadows; elevation appears only on interactive `ProjectCard` hover or focused skip-link overlays.

## Shapes

The system balances sharp architectural drafting plates with disciplined corner radii tuned to component scale.

- **Sharp Dossier Plates (`0px` radius):** The hero portrait `<figure>` frame and the 4-column Discipline Matrix outer container and cells use crisp `0px` corners with `1px` structural borders (`gap-px` hairline matrix).
- **Controlled Radius Scale:**
  - `12px` (`0.75rem`): Primary dossier containers (`About`, `ProjectCard`, `Skills` domain cards, `Contact` panels, `/cv` dossier sheet).
  - `8px` (`0.5rem`): Interactive controls, filter pills, card CTA buttons, `/cv` toolbar actions, contact inputs, and submit button.
  - `6px` (`0.375rem`): Status badges, inner project preview frame, category badges, technical stack tags, timeline type badges, and mobile header controls.
  - `4px` (`0.25rem`): Dense `/cv` print project stack tags.
  - `9999px`: Hero live-status pulse dot (`8px`) and active navigation indicator bar (`2px` height).

### Named Rules
**The Unclipped Plate Framing Rule.** Project media sits inside an `aspect-[16/10]` mineral well (`--bg-surface-muted`) with `10px` (`p-2.5`) padding and an inner `6px`-radius framed surface (`--border-subtle`, `--bg-surface`). Images render with `object-contain` (never tilted, cropped, or obscured) and apply `dark:brightness-95` to reduce white-diagram glare in Dark mode, scaling smoothly to `1.02` on hover when motion is allowed. The portrait uses `aspect-[4/5]` `object-cover object-top` inside an unrounded `8px`-padded plate with a hairline-separated caption footer.

## Components

Every interactive control enforces a `44px` minimum tap target (`min-h-11` / `h-11 w-11`) and a `2px` `--accent-primary` `:focus-visible` outline with `2px` offset.

### Navigation
- **Desktop (`>= 768px`):** Sticky `56px` (`h-14`) single-row bar (`max-w-[72rem]`) with the `Schibsted Grotesk` wordmark (`-0.02em` tracking) on the left, 6 section links + `CV` link in the center-right, and an inline `44px × 44px` `ThemeSwitch` button on the far right. Active links shift to `--accent-primary` and share a Framer Motion spring underline (`layoutId="activeNavIndicator"`, `stiffness: 380, damping: 32`).
- **Mobile (`< 768px`):** Single-row bar keeps the compact wordmark (`Sowmik S. Karmakar`), a `CV` pill link (`bg-[var(--accent-tint)]` when active), a `44px × 44px` bordered menu toggle (`aria-expanded`, `aria-controls="mobile-nav-menu"`), and the inline `ThemeSwitch`. Opening the toggle reveals `#mobile-nav-menu` with `44px`-tall section links; clicking any link or pressing `Escape` closes the drawer.

### Buttons
- **Shape:** `8px` radius (`rounded-lg`) on cards, forms, and `/cv` toolbar; `6px` radius (`rounded-md`) on hero CTA row and `44px × 44px` icon links.
- **Primary:** `--accent-primary` fill with `#ffffff` ink in Light mode and `#09131c` ink in Dark mode, `10px 20px` padding (`px-5 py-2.5`, `px-4 py-2` on secondary-width actions), `font-semibold` or `font-medium` `14px` text.
- **Hover / Focus:** Transitions smoothly to `--accent-primary-hover`; `2px` `--accent-primary` focus ring with `2px` offset.
- **Secondary / Outline:** `--bg-surface` fill, `1px` `--border-control` stroke, `--text-primary` ink, transitioning to `--bg-surface-hover` (or `--accent-primary` border/text on social icon buttons).

### Filter Pills & Badges
- **Filter Pills (Projects & Skills):** `8px` radius (`min-h-11`), `1px` border (`--border-control` inactive, `--accent-primary` active), `px-3.5 py-2`, label + `tabular-nums` monospace count. Active pills animate an inner `--accent-tint` highlight (`layoutId`, `0s` duration when `prefers-reduced-motion` is enabled).
- **Status & Semantic Badges:** `6px` radius (`px-2.5 py-1` or `px-3 py-1.5`), `12px` `Source Sans 3` medium text: Hero status badge (`--status-tint` + `8px` `--accent-secondary` dot), Project category badge (`--accent-tint`), and Timeline type badges (Work in `--status-tint`, Education in `--accent-tint`, Independent Study in `--bg-surface-muted`).
- **Technical Stack & Skill Chips:** Static `6px`-radius pills (`--bg-surface-muted`, `1px` `--border-subtle`, `JetBrains Mono` `12px` on project cards / `14px` on skill domain cards).

### Cards / Containers
- **Corner Style:** `12px` radius (`0px` on Hero portrait and Discipline Matrix).
- **Background & Border:** `--bg-surface` with `1px` `--border-subtle` stroke.
- **Shadow Strategy:** Flat at rest; `hover:shadow-md` and `-2px` translate on `ProjectCard` only.
- **Internal Padding:** `24px` (`p-6`, `p-5 sm:p-6` on project/skill cards, `sm:p-8` on About, `sm:p-10` on `/cv` dossier sheet).

### Discipline Matrix
- **Structure:** Four equal-width button cells in a `1px` `--border-subtle` hairline grid (`gap-px bg-[var(--border-subtle)]`) directly beneath the Hero split. Each cell displays a `Schibsted Grotesk` title, top-right `ArrowUpRight` icon (`translate-x-0.5 -translate-y-0.5` on hover), and concise `14px` discipline summary, routing directly to filtered `#projects` or `#education` sections.

### Semantic Timeline
- **Structure:** Ordered `<ol>` list separated by `1px` `--border-subtle` horizontal rules (`py-6`), pairing a `200px` left column (`<time>` in `JetBrains Mono` `tabular-nums` + semantic `typeLabel` badge) with a structured title, institution/location, and `65ch` prose description on the right.

### Inputs / Fields
- **Style:** `8px` radius (`min-h-11`), `--bg-canvas` fill inside `--bg-surface` form card, `1px` `--border-control` stroke, `10px 14px` padding, `14px` text with `--text-muted` placeholder.
- **Focus:** Shifts border to `--accent-primary` with `2px` `--accent-primary` outline (`outline-offset: 0`).
- **Validation & Feedback:** Includes a `tabular-nums` live character counter (`0 / 5,000`), inline `role="alert"` (error) or `role="status"` (success) banners, and a pending spinner state on `SubmitBtn` (`disabled:opacity-65`).

## Do's and Don'ts

### Do:
- **Do** frame all project screenshots inside the `aspect-[16/10]` inset mineral plate with `object-contain` and `dark:brightness-95` so architectural diagrams remain unclipped and glare-free.
- **Do** enforce `44px` (`min-h-11`) minimum hit targets and `2px` `--accent-primary` `:focus-visible` outlines on every button, link, filter pill, and form control.
- **Do** pair Light and Dark CSS variables identically across `:root` and `html.dark`, maintaining `>= 4.5:1` contrast for text and `>= 3:1` for borders/controls, while forcing the Light palette in `@media print`.
- **Do** respect `prefers-reduced-motion` through `MotionConfig reducedMotion="user"`, `useReducedMotion()`, `motion-safe:` utilities, and CSS `0.01ms` animation/transition overrides.
- **Do** reserve `JetBrains Mono` with `tabular-nums` exclusively for stack chips, skill pills, dates, counts, and character tallies.

### Don't:
- **Don't** introduce ambient glow blobs, floating glassmorphism pill headers, tilted/cropped image frames, or dark-only neon accents.
- **Don't** use `font-mono` for navigation links, prose, category/type badges, or `mailto:` contact links.
- **Don't** apply box shadows to static surface cards, timeline rows, or the `/cv` dossier sheet; keep elevation flat at rest.
- **Don't** let the mobile header wrap across two rows or overflow horizontally; keep the compact wordmark, `CV` shortcut, `44px` menu button, and inline `ThemeSwitch` on a single `56px` row.

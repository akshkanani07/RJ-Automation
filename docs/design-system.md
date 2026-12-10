# RJ Automation design system

## Theme

The site uses one mixed premium theme, not a light/dark mode:

- Ink and midnight navy for the hero, calls to action, navigation overlays, and footer.
- Warm ivory and cool mist for content surfaces.
- Emerald for primary actions, violet for secondary emphasis, and gold for small highlights.
- Color values and shadcn tokens are defined in `src/app/globals.css`; new UI should reuse those tokens rather than add one-off hex colors.
- Do not add a theme toggle, `next-themes`, or Tailwind `dark:` variants.

## Typography and layout

- Plus Jakarta Sans is used for display headings, Inter for body copy, and JetBrains Mono for eyebrow labels.
- Keep content within the shared `section-wrap` width and preserve the generous spacing and dark/light section rhythm.
- Public content should reflow from 360px upward without horizontal page scrolling.
- Keep one clear page-level `h1`; shared `SectionHeading` supports an `h1` variant for routes that use it as their page title.
- Keep claims and statistics grounded in editable Site Settings or verifiable facts. Sample projects and mock interfaces must remain explicitly illustrative.

## Interaction and accessibility

- Use the existing shadcn UI components and their theme tokens for new controls.
- Interactive targets should be at least 44px where practical; icon-only controls need accessible names and visible keyboard focus.
- Preserve semantic links, labels, keyboard navigation, and reduced-motion behavior.
- Use a labelled green WhatsApp pill with the visible text “Chat on WhatsApp” for page-level inquiry actions. Reserve icon-only buttons for project cards, the footer, and the floating action.
- Use `next/image` for project and screenshot media. Optimize local and Vercel Blob images; leave arbitrary external URLs unoptimized unless their host is explicitly trusted.

## Visual components

- `FounderCard` presents the solo founder, role, first-person working note, and the supplied portrait. It uses a gradient ring and falls back to a branded JR monogram if neither local portrait file exists.
- `GeneratedCover` creates a deterministic, project-specific workflow illustration when a project has no uploaded cover. Display “Sample cover” only for sample projects; keep the art decorative to assistive technology.
- `WhatsAppChatMockup`, `WorkflowCanvasMockup`, and `DashboardMockup` are responsive HTML/SVG product illustrations. They contain no client data and visibly carry an “Illustration” label with a concise accessible name.
- `ToolsMarquee` shows monochrome tool-name chips, pauses on hover/focus, and becomes static for reduced-motion preferences. Its duplicated visual row is hidden from assistive technology; the screen-reader list supplies tool names.
- `StatsStrip` reads its values from public Site Settings. Only all-numeric values count up, once when visible, and that effect is skipped for reduced motion.
- `EmptyState` replaces plain dashed boxes with a small workflow illustration, a concise honest message, and a contact link.

## Page patterns

- The owner sign-in uses a responsive split panel on large screens and a stacked layout on mobile. Keep the form centered and legible, preserve a clear public-site link, and make password visibility keyboard-accessible without changing authentication behavior.
- The home services bento uses two wide lead cards followed by consistent service cards. Cards link to their service details, and the final tablet card spans both columns rather than becoming an orphan.
- The process timeline is static, with a separate visible connector behind numbered nodes. It stays vertical on narrow layouts and becomes horizontal at large widths.
- The Services page uses a horizontally scrollable, touch-sized anchor index on mobile and a sticky vertical index on large screens. Keep its active section state in sync with the visible service section.
- Optional package cards are sourced only from owner-edited Site Settings. With no packages configured, render no package section; prices are clearly marked as starting ranges with final quotes agreed after discussion.
- Case studies use a semantic Home > Work > Project breadcrumb with matching `BreadcrumbList` JSON-LD. Their result metric tile appears only when a metric begins the result headline; a table of contents appears only for three or more markdown h2 headings.
- Screenshot galleries open in an accessible, keyboard-operable lightbox with a caption and counter. Demo video embeds load only after an explicit play action and use privacy-friendly provider domains.
- Work filters use touch-sized industry chips on larger screens, a select on small screens, an announced result count, and visible-first animated cards. Respect reduced motion and provide a clear empty state.
- The ROI calculator keeps its three primary slider controls paired with bounded number inputs; less common assumptions stay in a native disclosure. Presets must be labelled “Example scenario,” remain illustrative, and must never be presented as client results.
- ROI results are estimates based only on visitor inputs. Label the KPI values and visual scales as estimates, and keep the live region to one short summary rather than repeating the entire result panel.

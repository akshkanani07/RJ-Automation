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

## Interaction and accessibility

- Use the existing shadcn UI components and their theme tokens for new controls.
- Interactive targets should be at least 44px where practical; icon-only controls need accessible names and visible keyboard focus.
- Preserve semantic links, labels, keyboard navigation, and reduced-motion behavior.
- Use a labelled green WhatsApp pill with the visible text “Chat on WhatsApp” for page-level inquiry actions. Reserve icon-only buttons for project cards, the footer, and the floating action.
- Use `next/image` for project and screenshot media. Optimize local and Vercel Blob images; leave arbitrary external URLs unoptimized unless their host is explicitly trusted.

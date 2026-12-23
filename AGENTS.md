<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md — SMK Portfolio

SMK's one-page studio site: hero, selected work, impact, contact form and footer.

For every change: make it correct, simple and small. Follow the patterns already in the repo, and leave no duplicated, unused or no-op code, and no redundant files, behind. Don't refactor unrelated code or add a dependency without a clear need.

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript `strict`, Tailwind CSS 4.
- Static export (`output: 'export'` in `next.config.ts`): `pnpm build` writes plain files to `out/`, and nothing runs on a server afterwards. So:
  - Data fetched in a server component (e.g. the projects JSON in `Projects.tsx`) is read once, at build time. A change to that data shows only after the next build. Next keeps fetched data in `.next/cache/fetch-cache` and would reuse it in later builds, so `pnpm build` deletes that folder first; `cache: 'no-store'` is not an option, because it breaks the static export.
  - Images are served as-is (`images.unoptimized`): don't add `unoptimized` or `sizes` to `next/image`; they have no effect.
  - No route handlers, server actions or cookies. The contact form needs an external form service to send anything.

## Where code goes

| Path                     | Holds                                                                                                                                       |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/app/`               | `layout.tsx` (fonts, metadata), `page.tsx` (puts the sections in order), `globals.css` (Tailwind and theme tokens).                         |
| `src/components/<Name>/` | One page section or shared piece: `Name.tsx` plus an `index.ts` barrel. Extra files only when needed (`Name.css`, a client `NameView.tsx`). |
| `src/components/ui/`     | Small presentational pieces reused across sections (`Logo`, `OrbitIllustration`, `ScribbleUnderline`).                                      |
| `src/containers/<Name>/` | Interactive parts that own state (`ContactForm`), same folder shape.                                                                        |
| `src/constants/`         | Content lists used by more than one section (`navLinks`, `pillars`, `services`).                                                            |
| `src/assets/images/`     | Images imported in code (get blur placeholders). `public/` only for files referenced by URL, such as CSS backgrounds.                       |

- Data used by one section stays in that section's file. Move it to `src/constants/` only when a second section needs it.
- Before adding a component, check `src/components/ui/` for one that already does the job.
- Don't add files that aren't used: no placeholder folders, catch-all `utils.ts`/`helpers.ts`, or unused assets.
- Section components use named exports (`export function Hero`); `ui/` pieces use default exports. Import through the barrel (`@/components/Hero`).
- Use the `@/` alias for imports outside the current folder.

## Writing code

### Keep it pure and simple

- Calculations and data shaping go in plain functions or constants at the top of the file, not inline in JSX. Keep side effects (scroll listeners, `fetch`) in effects or server components.
- Don't mutate props, state or shared constants; build new values instead.
- Build only what the task needs: no options, props or abstractions for hypothetical future use.

### No repetition

- When the same markup or class list appears twice for the same reason, extract it once: a component in `ui/`, a class-string constant (`ctaClass`, `frameClass`), or a list rendered with `map` (nav links, view toggle buttons, SVG layers).
- Don't merge things that only look alike, and don't add one-line wrappers that only rename something.
- In CSS, put repeated timings, colours and values in custom properties.

### React

- Components are server components by default. Add `'use client'` only where state, effects, event handlers or browser APIs are needed, and keep that part small (e.g. `Projects.tsx` fetches on the server and passes data to the client `ProjectsView.tsx`).
- Derive values during render instead of copying them into state. Use effects only for things outside React (scroll, keyboard, media queries), and always clean them up.
- Don't add `useMemo`, `useCallback` or `React.memo` without a measured reason.
- Respect `prefers-reduced-motion` for every animation.

### Styling

- Tailwind utilities with the theme tokens from `globals.css`: colours `cream`, `ink`, `olive`; fonts `font-sans`, `font-script`; sizes `text-hero`, `text-2xs`. Use opacity variants (`text-ink/70`) rather than new colours.
- Plain CSS files only where Tailwind gets unwieldy (complex animations, styling a third-party library). `next.config.ts` runs every `.css` file through Tailwind as global CSS, so CSS Modules don't work: prefix class names by section (`work-*`, `contact-phone`) and use `var(--color-ink)` / `color-mix()` instead of hard-coded colours.
- Mobile first; check small and large screens.
- Accessibility: semantic elements, a label for every field, `aria-hidden` on decorative SVGs, visible focus, full keyboard support.

### Readability

- Descriptive names, units in names when unclear (`DEG_PER_PX`), named constants instead of magic numbers.
- Return early for edge cases; keep nesting shallow.
- Comments explain why (a layout constraint, a browser quirk), not what the next line does. Keep them true when code changes.

## Before you finish

Make two passes and report both:

1. **Rules:** the change follows this file.
2. **Code polish:** in every changed file, remove duplicated code, unused imports, variables, props, classes, CSS rules and files, lines with no effect, and stale comments.

Then run:

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

There are no automated tests, so check the changed part in the browser on desktop and mobile. `pnpm dev` shows changes live. A static server pointed at `out/` shows only what the last `pnpm build` produced. Report any check that fails or couldn't be run.

## Project setup

- pnpm is the package manager (`pnpm-lock.yaml`). Don't add another lockfile.
- Formatting is Prettier (single quotes, `prettier-plugin-tailwindcss` sorts classes): `pnpm format`.
- Commits follow Conventional Commits (`feat:`, `fix:`, `chore:`…), enforced by commitlint. The pre-commit hook runs lint-staged (ESLint and Prettier on staged files).

## Priority

Correctness, security, accessibility and explicit task requirements come before the style rules here. If a rule doesn't fit a case, explain the trade-off instead of forcing it.

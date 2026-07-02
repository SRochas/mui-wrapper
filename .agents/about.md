# About this repository

A React 19 + TypeScript + Vite project that wraps Material UI (`@mui/material` v9, `@mui/icons-material`) into a local component library under `src/components/`. Package manager is **pnpm**.

## Commands

- `pnpm dev` — start the Vite dev server (the actual app, `src/App.tsx`)
- `pnpm storybook` — start Storybook on port 6006 (component-by-component preview/dev environment)
- `pnpm build` — typecheck (`tsc -b`) then production build
- `pnpm lint` — ESLint over the repo
- `pnpm build-storybook` — build a static Storybook
- `npx vitest --project storybook run` — run every story as a browser test (Playwright/Chromium). Run this after any change under `src/components/` or `src/stories/`. Scope to one file with `npx vitest --project storybook run path/to/Foo.stories.tsx`.
- `pnpm tsc -b` — typecheck only (fast, no test run)

If Storybook or its Vitest runner throws confusing "unable to index files" / "makeTitle" errors that don't correspond to any real code change, it's almost always a stale dependency cache, not a real bug: clear `node_modules/.vite`, `node_modules/.vite-temp`, and `node_modules/.cache`, then retry.

## Where a component change actually belongs — read this before editing a button, input, etc.

This is the single most important thing to get right in this repo, because the two locations look similar but do very different things:

- **`src/components/atoms/<Name>.tsx`** — the real, reusable component. This is a thin wrapper around the matching MUI component (e.g. `Button.tsx` wraps `@mui/material/Button`), re-exporting its prop types and spreading props through. **If someone asks you to change how a component looks or behaves — its default size, color, variant, spacing, anything — this is the file to edit.** This is the only place a change actually affects every real usage of the component across the app.
- **`src/stories/atoms/<Name>.stories.tsx`** — a Storybook *demo* file, colocated separately from the component on purpose. Each exported `Story` passes a fixed set of `args` (e.g. `{ variant: 'contained', color: 'success' }`) purely to render one example in the Storybook UI for documentation/visual-testing purposes. **Editing a story's `args` only changes that one demo preview.** It does not change the component's actual default props, and it has zero effect on the component anywhere it's used in the real app (`src/App.tsx`, other components, etc.). Do not "fix" a component request by editing story args — that produces a change that looks correct in Storybook but does nothing in the real app.

Rule of thumb: a request like "make the button bigger / green / rounded" is almost always about the component's *default* appearance, which means editing `src/components/atoms/Button.tsx` (or, for a color/typography change that should apply app-wide, the shared MUI theme — see below), not the story file. Only touch a story file if you're asked to add/adjust a demo, or if you're updating the story so it still reflects a change you already made to the real component (e.g. its default `args` no longer match the new default look, or a story needs a new variant to demonstrate the change).

Components are imported via the `@components/atoms/<Name>` path alias (configured in both `tsconfig.app.json` `paths` and `vite.config.ts` `resolve.alias` — both must stay in sync if you add a new alias).

## Theming

`src/components/atoms/ThemeProvider.tsx` wraps MUI's `ThemeProvider`. For a global look-and-feel change (brand color, typography scale, spacing scale) that should apply consistently everywhere, prefer changing the shared MUI theme (a `createTheme(...)` call) over hardcoding style props on individual components one at a time — that keeps the whole app consistent and is usually what's actually being asked for even if the request names one component (e.g. "make buttons green" likely means `theme.palette.primary` or `theme.palette.success`, not a one-off override).

`.storybook/preview.tsx` wires `ThemeProvider` to Storybook's built-in background toolbar so switching the light/dark swatch swaps the MUI theme mode. The toolbar's global state is a nested object — `context.globals.backgrounds.value` (`'light' | 'dark'`) — not a bare string. This is a real gotcha: comparing `context.globals.backgrounds === 'dark'` silently and permanently fails (it's never true), so if you're touching that decorator, check `.value`.

## Storybook conventions

- Config: `.storybook/main.ts` (stories glob: `src/**/*.stories.@(js|jsx|mjs|ts|tsx)`) and `.storybook/preview.tsx` (global CSS/font imports, the theme decorator above).
- Every atom has a colocated-by-category story file under `src/stories/atoms/`, tagged `['ai-generated']` once verified passing (or `['ai-generated', 'needs-work']` if not yet verified — strip that second tag only after `npx vitest --project storybook run` passes for the file).
- There is exactly one `CssCheck` story in the whole project (currently in `Button.stories.tsx`) that asserts a concrete `getComputedStyle(...)` value, proving MUI's real styles are loading in the preview — don't add a second one, and don't weaken its assertion to make an unrelated change pass; update it to assert the new correct value instead.
- After changing a component's real default (in `src/components/atoms/`), its story's fixed `args` may need a matching update so the demo still reflects reality — but that's a follow-on to the real fix, not a substitute for it.

## MUI MCP

- `.mcp.json` registers the `mui-mcp` MCP server (`@mui/mcp`), enabled via `.claude/settings.local.json`. Use it to pull up-to-date Material UI component docs/APIs instead of relying on training data, since MUI's API changes across versions.
- `.agents/mui-llms.txt` is an `llms.txt`-style index of Material UI documentation pages — a fallback reference for MUI component docs.
- The installed MUI major version is v9 — verify APIs against v9 docs, not older MUI versions from training data.

## Architecture notes

- Entry point: `src/main.tsx` mounts `<App />` from `src/App.tsx` into `#root` (`index.html`). `src/App.tsx` is still the stock Vite template scaffold (counter demo) — expect it to be replaced as real usages of the component library are built out.
- The React Compiler (`babel-plugin-react-compiler`) is enabled in `vite.config.ts` via `@rolldown/plugin-babel` — components are auto-memoized, keep this in mind when debugging unexpected re-render behavior.
- Roboto font is loaded via `@fontsource/roboto`, not the Google Fonts CDN.

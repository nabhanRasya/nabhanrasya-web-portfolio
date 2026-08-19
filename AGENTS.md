# Repository Guidelines

## Project Structure & Module Organization

This repository is a Next.js portfolio application. Pages and API handlers live in `pages/`, including `pages/blog/` and `pages/api/`. Reusable React UI belongs in `components/`, animation helpers in `animations/`, and shared utilities in `utils/`. Portfolio content is in `data/portfolio.json`; Markdown posts belong in `_posts/`. CSS is in `styles/`, while static images and icons are in `public/`. Keep new content and assets in these locations.

## Build, Test, and Development Commands

Use Bun, matching the checked-in `bun.lock` file.

- `bun install` - install dependencies.
- `bun dev` - start the local Next.js development server.
- `bun run lint` - run Next.js ESLint checks.
- `bun run build` - create a production build and catch compile-time errors.
- `bun start` - serve the completed production build locally.

There is no automated test script or test directory. Run lint and a production build before submitting changes.

## Coding Style & Naming Conventions

Use JavaScript/JSX with two-space indentation, semicolons, and the existing ESLint configuration (`next/core-web-vitals`). Use PascalCase for component directories and exports (for example, `components/WorkCard/`), camelCase for utilities and variables, and descriptive route names under `pages/`. Prefer Tailwind utility classes; add shared rules to `styles/` when reused. Preserve dark-mode and responsive behavior.

## Testing Guidelines

No test framework or coverage threshold is configured. For UI changes, check the affected route at desktop and mobile widths, both themes, and any related API/blog flow. Include screenshots in the pull request when visual behavior changes.

## Commit & Pull Request Guidelines

Git history is not available in this checkout, so no established message pattern can be inferred. Use short, imperative messages with a clear scope, such as `Add project card links` or `Fix blog slug rendering`. Pull requests should explain the user-visible change, list validation commands, link an issue when applicable, and include screenshots or a short demo for visual changes. Keep unrelated refactors out.

## Configuration & Content Safety

Do not commit secrets or local environment files. Check edits to `data/portfolio.json` and `_posts/` for valid JSON/Markdown, and ensure API changes do not expose private data. Confirm the production build succeeds before deployment.

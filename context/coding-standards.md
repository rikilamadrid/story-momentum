# Coding Standards

## TypeScript

- Use strict mode.
- Avoid `any`; prefer proper types or `unknown`.
- Define interfaces or types for props, data models, and external responses.
- Let inference work when it keeps code clear.

## React

- Use functional components.
- Use hooks for state and side effects.
- Keep components focused on one job.
- Extract reusable logic into custom hooks when it improves clarity.

## Next.js

- Prefer server components by default.
- Use `'use client'` only when interactivity or browser APIs require it.
- Use `generateStaticParams` and `generateMetadata` for dynamic content routes when appropriate.
- If the app is a static export, document those constraints clearly here.

## Tailwind CSS v4

- Do not create `tailwind.config.js` or `tailwind.config.ts` unless the project truly requires a different setup.
- Keep theme configuration in CSS with `@theme` and CSS custom properties.
- Centralize tokens for color, spacing, radius, and shadow.

Example:

```css
@import "tailwindcss";

@theme {
  --color-primary: oklch(50% 0.2 250);
}
```

## File Organization

- Routes: `src/app/`
- Shared UI: `src/components/ui/`
- Feature components: `src/components/`
- Data models and content: `src/data/` or another clearly documented source
- Utilities and stores: `src/lib/`
- Design tokens: `src/styles/`

Adjust these paths if the repo uses a different structure.

## Naming

- Components: PascalCase
- Functions: camelCase
- Constants: SCREAMING_SNAKE_CASE
- Types and interfaces: PascalCase
- Files: match the project convention consistently

## Styling

- Use Tailwind for styling unless the repo documents another approach.
- Prefer shared primitives and tokens over one-off styles.
- Avoid inline styles unless they are truly dynamic and justified.

## Data

- Prefer typed, version-controlled content for small and medium projects.
- Keep UI surfaces data-driven when possible.
- Only introduce client persistence when the feature genuinely needs it.

## Error Handling

- Handle fallible browser, network, and async operations deliberately.
- Show user-facing failures in a consistent way.

## Code Quality

- No commented-out code unless there is a strong reason to keep it temporarily.
- No unused imports or variables.
- Favor readable functions over clever ones.

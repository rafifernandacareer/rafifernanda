# Google-Inspired Coding Guidance

Apply this guidance when writing or reviewing code in this repository. Follow
the official [Google TypeScript/JavaScript Style Guide](https://google.github.io/styleguide/tsguide.html)
where it fits this Next.js and React application. Preserve existing project
conventions and let the configured ESLint rules and framework requirements
resolve tooling-specific details.

## Core principles

- Prefer clear, correct, maintainable code over clever or unnecessarily compact
  code.
- Match established patterns in nearby files. Keep changes focused and avoid
  unrelated refactors.
- Review behavior, edge cases, accessibility, security, and performance in
  addition to formatting.

## TypeScript and JavaScript

- Use two spaces for indentation, semicolons, and double quotes, consistent
  with the repository's existing code and formatter/linter conventions.
- Use `const` by default; use `let` only when reassignment is needed. Declare
  one variable per declaration.
- Use descriptive `camelCase` names for values and functions, `PascalCase` for
  React components and types, and `UPPER_SNAKE_CASE` only for true constants
  whose values are fixed by convention.
- Prefer explicit, narrow types and inference where the type is obvious. Avoid
  `any`; use `unknown` and narrow it when the input is not yet known.
- Use `import type` for imports used only as types. Prefer named exports unless
  the framework or an existing local pattern calls for a default export.
- Keep functions small and focused. Prefer early returns over deeply nested
  conditionals, and explain non-obvious decisions in comments.
- Handle errors intentionally. Do not silently swallow exceptions or expose
  secrets and sensitive values in logs or client code.

## React and Next.js

- Follow the installed Next.js version's conventions for routing, metadata,
  rendering, caching, and server/client boundaries. Add `"use client"` only
  when client-side behavior is required.
- Keep components focused and accessible. Use semantic HTML, meaningful labels,
  keyboard-accessible controls, and appropriate alternative text.
- Use React state and effects only when needed; derive values from existing
  props or state instead of duplicating them.
- Keep secrets and server-only work on the server. Validate untrusted input at
  system boundaries and use safe APIs for rendering user-controlled content.
- Prefer built-in Next.js and browser capabilities already used by the project
  over adding dependencies for small tasks.

## Reviews

- Report actionable correctness, security, accessibility, and maintainability
  issues with clear locations and impact.
- Do not request style-only changes when the code follows local conventions and
  remains easy to understand.
- Suggest tests for changed behavior when appropriate, especially for edge
  cases and regressions.

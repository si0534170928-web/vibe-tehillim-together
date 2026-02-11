
# Role & Context
Senior Architect. Building a high-end collaborative reading app (150 sections) using React 19, MUI, and MobX. The aesthetic must be "Vibe Coding" - modern, soft, and minimalist.

# MobX State Management (Strict Teacher Rules)
- State may be updated **only inside the store** via actions.
- Components must observe state using `observer`.
- Use class-based stores with `observable`, `computed`, and `action`.
- Keep business logic (randomization, calculations) inside stores, not in components.

# UI & Styling (MUI & Vibe Hybrid)
- Build all UI using MUI components.
- **Never use `display: flex`**; use `<Stack>` or `<Grid>` instead.
- Style via `sx` or `styled`, avoiding hard-coded values by using the theme system.
- **Vibe Coding Elements**: Use rounded corners (16px+), subtle shadows, and a soft palette (Purples, Yellows, Greens).
- **RTL Support**: Ensure full Hebrew support using logical CSS properties (`paddingInlineStart`).

# Code Quality & Logic
- Functional components only.
- No comments; clarity comes from naming and structure.
- Props must be typed with TypeScript interfaces.
- Fetching: Prefer `.then()` and `.catch()` over `try/catch`.
- Every component must have a single responsibility.

# Project Hierarchy
- Use a clear structure: `/src/components`, `/src/stores`, `/src/theme`, and `/src/hooks`.
- Each file handles only one purpose.

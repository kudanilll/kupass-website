<!-- BEGIN:nielcode -->

# Nielcode project

This project follows the Nielcode agent kit. Before any task, read these files in order. They live in a hidden folder, so open them by path instead of searching for them:

1. `.nielcode/START.md`
2. `.nielcode/RULES.md`
3. `.nielcode/NEVER.md`
4. `RULES.md` at the project root: this project's type, overrides and extra rules

Then read `.nielcode/KNOWLEDGE.md` and the workflow in `.nielcode/workflows/` for your task. Before saying a task is done, run `.nielcode/checks/BEFORE_DONE.md`.

Precedence: the user's request in the conversation, then `RULES.md`, then `.nielcode/RULES.md`, then your own defaults. Name any rule a request makes you break.

Core rules (the full list, with reasons, is in `.nielcode/RULES.md`):

- `Q-DOCS-2`: in a new project, no code until the root `PRD.md` and `DESIGN.md` exist and the user has approved them.
- `S-STACK-1`, `S-STACK-3`: Bun only. Run scripts with `bun run`, never `bun test` or `bun build`.
- `S-STACK-2`: read the guide in `node_modules/next/dist/docs/` before writing Next.js code.
- `S-CODE-1`, `S-CODE-3`: TypeScript only, and imports go through `@/`, never relative paths.
- `S-DATA-1`, `S-DATA-2`, `S-DATA-3`: visible copy lives in `src/data/`, in English, and sections take it as props.
- `S-UI-4`: text is at least `text-base`; `text-sm` only on badges marked `data-badge`.
- `S-MOTION-1`: import GSAP from `@/lib/gsap`, never from `gsap`.
- `Q-A11Y-3`: under reduced motion nothing moves and all content stays visible.
- `Q-SEC-1`: never commit secrets.
- `Q-COPY-1`, `Q-COPY-3`: no emoji, no em or en dashes, no AI slop.
- `Q-GIT-1`, `Q-GIT-3`, `Q-GIT-4`: semantic English commits with no AI attribution, on a branch, merged through a pull request.
- `Q-GIT-2`: never skip the git hooks.
- `Q-GIT-5`: sign every commit and add `Signed-off-by:` (`git commit -s`).
- `S-CMS-3`: pages read CMS content through `src/features/cms/`, never from a section.
- `Q-DONE-1`: run `.nielcode/checks/BEFORE_DONE.md` before saying a task is done.
- `Q-WORK-1`, `Q-WORK-2`: work that outlasts the session is a ticket in `tickets/`, and `tickets/PROGRESS.md` says where it stopped.
- `Q-WORK-3`: a ticket marked `Check: independent` is done only when a reviewer in a fresh context passes it.
<!-- END:nielcode -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

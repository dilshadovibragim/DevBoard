# Publishing checklist

**Repo name:** `devboard-developer-workspace`
**Description:** Developer productivity workspace with tasks, Kanban board, GitHub explorer and goals. React, Vite, Recharts, Framer Motion.
**Topics:** `react` `vite` `productivity` `kanban` `github-api` `recharts` `framer-motion` `react-router` `localstorage` `portfolio-project`

## Suggested commits

1. `chore: scaffold Vite React project`
2. `feat: add layout, routing and design tokens`
3. `feat: add task CRUD with LocalStorage`
4. `feat: add Kanban board with drag and drop`
5. `feat: add GitHub explorer with rate-limit handling`
6. `feat: add goals, agenda and dashboard chart`
7. `feat: add settings with backup and restore`
8. `docs: add README and deployment config`

## Before pushing

- [ ] `node_modules`, `dist` and `.env` are not committed
- [ ] Add real screenshots to `docs/screenshots/` and update the README table
- [ ] Add the live URL to the README after deploying

## Manual test checklist (against the live GitHub API)

- [ ] Search a real username; profile and repos load
- [ ] Search a name that does not exist; error is clear
- [ ] Repeat searches quickly to see the 5-minute cache
- [ ] Create, edit, complete and delete a task; reload and check persistence
- [ ] Drag a board card between columns; also use "Move to"
- [ ] Export a backup, delete all data, import the backup
- [ ] Check every page at 390 px width

## Short description for recruiters

DevBoard is a responsive developer workspace built with React and Vite: task management, an accessible Kanban board, a GitHub profile explorer with typed error handling and rate-limit awareness, manually tracked goals, and a dashboard whose statistics come only from saved data. It includes backup and restore, reduced-motion support and keyboard-friendly dialogs.

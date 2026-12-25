# DevBoard

A developer productivity workspace built with React and Vite. Manage tasks, run a Kanban board, explore any public GitHub profile, track personal goals, and see your deadlines in an agenda. It runs entirely in the browser. There is no backend.

## Screenshots

Add your own screenshots to `docs/screenshots/` and link them here.

| Dashboard | Board | GitHub explorer |
| --- | --- | --- |
| _screenshot placeholder_ | _screenshot placeholder_ | _screenshot placeholder_ |

## Features

- **Dashboard:** date, tasks due today, completed count, active projects, GitHub summary, recent activity, quick actions and a 7-day productivity chart. Every number comes from your saved tasks and goals or from a clearly labelled GitHub API response.
- **Tasks:** create, edit, complete and delete tasks with title, description, priority, status, due date and project. Search by title, filter by status, priority and project, sort by due or creation date. Form validation, delete confirmation and empty states.
- **Kanban board:** Todo, In Progress and Done columns synced with the task list. Drag and drop with a mouse, or use the "Move to" menu on each card (keyboard and touch friendly).
- **GitHub explorer:** search a public username to see the avatar, profile link, repo count, followers, following and repositories with description, language, stars, forks and last update. Sort by stars or recent updates and filter by language. Handles unknown users, rate limits and network errors.
- **Goals:** goals with optional target dates and manually tracked progress. Progress is never measured automatically.
- **Agenda:** overdue, due today, upcoming, goals with target dates and recently completed tasks.
- **Settings:** reduce-motion toggle, JSON export and import, optional sample data, delete all data.
- **Accessible and responsive:** skip link, semantic landmarks, labelled controls, native `<dialog>` modals, visible focus, reduced-motion support, and layouts for desktop, tablet and mobile.

## Tech stack

React 18, Vite 5, React Router 6, Recharts, Framer Motion, Lucide React, CSS Modules, LocalStorage, GitHub REST API.

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build locally
```

No environment variables or API keys are needed.

## GitHub API integration

`src/services/githubApi.js` is the only file that talks to GitHub. A lookup makes two public requests:

- `GET https://api.github.com/users/{username}`
- `GET https://api.github.com/users/{username}/repos?per_page=100&sort=updated`

The service validates the username, normalizes the responses, restricts links to `https://github.com/`, caches results for 5 minutes in memory, and turns failures into typed errors (`invalid`, `not-found`, `rate-limit`, `network`, `api`). Repository links open in a new tab with `rel="noopener noreferrer"`.

### API limitations

- **Rate limit:** unauthenticated requests are limited to 60 per hour per IP address. Each lookup uses 2 requests, so about 30 lookups per hour. When the limit is hit, the app shows when it resets (if GitHub reports it).
- **No token:** a token in frontend code would be public, so none is used. A token-based flow would need a small backend.
- **100 repositories:** only the 100 most recently updated public repositories are loaded.
- Only public data is available. Private repositories and activity are not shown.

## Data storage

Tasks, goals and preferences are stored in your browser's LocalStorage. It is not a cloud database: it is unencrypted, not synced between devices, and clearing site data deletes it. Use Settings to export a JSON backup. Invalid or corrupted stored data is ignored and the app starts empty instead of crashing.

## Architecture

```
src/
  app/         App providers and routes
  components/
    layout/    AppLayout, Sidebar
    ui/        Modal, ConfirmDialog, Field, Badge, StatCard, EmptyState, PageHeader
    dashboard/ ProductivityChart, ActivityFeed, AgendaList
    tasks/     TaskForm, TaskRow, TaskCard, TaskFilters, useTaskDialogs
    github/    ProfileCard, RepoList, GitHubError
    goals/     GoalForm, GoalCard
  context/     Tasks, Goals, Settings, Toast
  hooks/       useLocalStorage, useGithubUser, usePageTitle
  pages/       one component per route
  services/    githubApi.js (all network code)
  utils/       dates, task filtering/sorting, agenda, activity, chart data, validators
  styles/      global design tokens and primitives
```

Routes: `/` dashboard, `/tasks`, `/board`, `/github`, `/goals`, `/settings`, plus `/agenda` (added for the calendar and activity section) and a 404 page.

## Deployment

**Vercel:** import the repository with the Vite preset. `vercel.json` rewrites all routes to `index.html`.

**Netlify:** build command `npm run build`, publish directory `dist`. `public/_redirects` handles client-side routing.

## Known limitations

- Data lives in one browser only. There is no sync or account.
- Drag and drop uses the HTML5 API, which does not work on touch screens. The "Move to" menu is the touch alternative.
- The live GitHub API was not reachable from the build environment, so development testing used mocked responses in GitHub's documented format. Check a real lookup after you deploy.
- The dashboard GitHub summary shows the last lookup and can be out of date.

## Future improvements

- Optional backend for sync and authenticated GitHub requests
- Recurring tasks and reminders
- Task tags, subtasks and a month calendar view
- Unit tests for utilities and the GitHub service

# Portfolio Frontend

The Angular single-page application behind [shafihassan.com](https://shafihassan.com). Every page — projects, skills, experience, resume, even a small playground of mini-games — is driven by live data from the companion [REST API](https://github.com/shafi-hassan0/portfolio-website-api) rather than hardcoded content.

**Live:** [shafihassan.com](https://shafihassan.com)
**Backend:** [portfolio-website-api](https://github.com/shafi-hassan0/portfolio-website-api)

## Highlights

- Built with Angular 22, backed entirely by a database-driven API — no page content is hardcoded
- A chat widget on every page lets visitors ask an AI assistant about Shafi's background, skills, and projects, backed by the [portfolio REST API](https://github.com/shafi-hassan0/portfolio-website-api)'s `/api/chat` endpoint
- End-to-end covered by a 150+ test Playwright suite ([portfolio-website-ui-tests](https://github.com/shafi-hassan0/portfolio-website-ui-tests)) that cross-checks rendered content against the live API, run across desktop Chrome and mobile Chrome on every deploy
- Fully automated CI/CD: a push to `main` triggers a deploy via [portfolio-website-infra](https://github.com/shafi-hassan0/portfolio-website-infra), which then runs the UI test suite and waits for the real result before reporting success or failure back as a commit status here

---

## For Developers

### Development server

```bash
ng serve
```

Open `http://localhost:4200/`. The app reloads automatically as you edit source files.

### Code scaffolding

```bash
ng generate component component-name
```

For the full list of schematics (`components`, `directives`, `pipes`, etc.):

```bash
ng generate --help
```

### Building

```bash
ng build
```

Production build artifacts land in `dist/`.

### Running unit tests

```bash
ng test
```

### Running end-to-end tests

E2E tests live in a separate repo: [portfolio-website-ui-tests](https://github.com/shafi-hassan0/portfolio-website-ui-tests), built with Playwright.

### Home page

`src/app/features/home/` renders two entirely different layouts from the same item data, toggled by a `md:` breakpoint rather than a route or component split: a desktop isometric room scene (hand-drawn desk furniture as SVG polygons, `hidden md:flex`) and a mobile icon grid (`md:hidden`). Both are always present in the DOM regardless of viewport — only CSS visibility differs — so each nav item can end up with more than one matching link element on the page.

Item labels aren't always identical to the persistent nav bar's: the home page's own `DeskItem` entries in `home.ts` label the About page's item "About Me" for a friendlier tap target, while the nav bar and most other references say "About". Both are intentional; don't assume they should match.

### Nav bar

`app.html` hides `<app-nav-bar />` on the exact home route (`@if (!isHomeRoute())`) — the home page has its own room-scene/icon-grid navigation instead, so the persistent nav bar would be redundant there. Keep this in mind if a test or feature assumes the nav bar is always present; it isn't on `/`.

### Chat widget

The robot-icon chat widget (`src/app/shared/chat-widget/`) is mounted once in `app.html` so it appears on every page. It's a self-contained Angular component: `chat-widget.ts` holds the message state and talks to the backend via `ChatService` (`src/app/core/services/chat.service.ts`), which posts to `POST /api/chat`. Handles the loading state while waiting on a reply, a friendly message on `429` (rate limited), and a generic error message for anything else.

### Deployment

A push to `main` triggers `.github/workflows/trigger-deploy.yml`, which notifies [portfolio-website-infra](https://github.com/shafi-hassan0/portfolio-website-infra). Infra rebuilds and redeploys the frontend, then dispatches the [UI test suite](https://github.com/shafi-hassan0/portfolio-website-ui-tests) and waits for it to finish — the result is reported back here as a commit status.

### Additional resources

[Angular CLI Overview and Command Reference](https://angular.dev/tools/cli)

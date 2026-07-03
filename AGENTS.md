# AGENTS.md — PushNotifications

## What this repo is

Electron app (macOS/Windows/Linux) for testing push notifications (APNs + FCM).
Main process: `main.js`. Renderer: `renderer.js` → React components in `components/`.

## Commands

- `npm install` — install deps (run this first after cloning)
- `npm start` — launch the app in dev mode via `npx electron main.js`
- `npm run dist` — build distributable (`.dmg`/`.zip` on macOS, `.msi` on Windows, `.AppImage`/`.deb` on Linux). Output: `dist/`.
- `npm run pack` — build without packaging (`electron-builder --dir`)

You can only build for the OS you're running on.

## Stack notes

- **React 16.2** with **Material-UI 0.x** (legacy, pre-v1 API). Components use `require()` + `React.createElement`, not JSX.
- **No JSX/JSX transform** — everything is raw `React.createElement`. Don't add JSX without adding a build step.
- **No tests, no lint, no typecheck** — there is no test suite or CI configured.
- `nodeIntegration: true` in `webPreferences` (no contextIsolation). This is intentional for this app.
- `apn` dep points at `node-apn/node-apn#master` (not a npm registry version). `npm install` may fail if that branch is rebased/force-pushed.

## Build artifacts

- `dist/` — output of `npm run dist` (gitignored presumably, but not configured here)
- `build/` — contains manual signing/packaging scripts (not used by `electron-builder`)

## macOS signing / notarization

`afterSignHook.js` is configured in `electron-builder` via `build.afterSign` (not shown in package.json but referenced in builder config). It needs `appleId` and `appleIdPassword` env vars.

## Workflow conventions

- **Git commits** — AI-generated commit messages must be written in Chinese.

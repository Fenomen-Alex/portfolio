# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Development Commands
- `npm install` – install all dependencies.
- `npm run dev` – start Vite development server (web). 
- `npm run build:web` – production web bundle.
- `npm run preview` – preview the production build locally.
- `npm run test:unit` – run Vitest unit tests.
- `npm run test:e2e` – run Playwright web E2E suite.
- `npm run tauri:dev` – launch Tauri desktop app in dev mode.
- `npm run tauri:build` – create native desktop binaries.
- `npm run test:desktop` – Playwright tests against the Tauri desktop build.
- `npm run android:sync` – build web assets and sync to Capacitor Android project.
- `npm run android:open` – open Android project in Android Studio.
- `npm run test:mobile` – Playwright mobile‑device tests via Capacitor.

## High‑Level Architecture
- **UI layer** – SolidJS components with Tailwind CSS for styling. The root `App.tsx` provides a signal‑based screen router (`menu`, `runner`, `interview`, `rpg`, `resume`).
- **Navigation** – `NavigationHeader` persists across screens and drives `setActiveScreen`.
- **Game engine** – PixiJS v8 is wrapped by `EngineCore` (initialises `Application`, handles resize, and provides a stage container). All game modes (`Mode1Runner`, `Mode2VisualNovel`, `Mode3RPG`) plug into this engine.
- **Input** – `InputController` normalises mouse, touch, and keyboard events for the three gameplay modes.
- **Data store** – `GlobalStore` (SolidJS context) holds runtime state; `careerData.ts` supplies static career‑era records used by UI overlays and game notifications.
- **Mode specifics**
  * **Fast Track Runner** – simple physics loop, jump input, procedural block generation, AABB collision, HUD notifications.
  * **Interview Simulation** – DAG of dialogue nodes tied to `CAREER_DATA_MATRIX`, Pixi avatar rendering, choice buttons overlayed via Tailwind, metric panels on selection.
  * **Deep Dive RPG** – tile‑grid map representing employers, collision against walls, proximity triggers that open project‑detail modals.
- **Cross‑platform wrappers** – `tauri.conf.json` defines desktop bundle; `capacitor.config.ts` defines mobile webview configuration. Both launch the same Vite‑served web assets.
- **Testing strategy** – Vitest for unit logic, Playwright for web, desktop (via Tauri webview), and mobile (Capacitor emulator) suites.

## Important Project Files
- `.config/tauri.conf.json` – Tauri desktop runtime settings.
- `.config/capacitor.config.ts` – Capacitor mobile configuration.
- `src/store/careerData.ts` – static career payload used throughout the app.
- `src/game/EngineCore.ts` – PixiJS bootstrap class.
- `src/App.tsx` – root screen router and navigation integration.
- `tests/` – unit (`tests/unit`), web E2E (`tests/e2e-web`), desktop (`tests/e2e-desktop`), mobile (`tests/e2e-mobile`).

## Development Tips
- Use the `src/store/GlobalStore` context to read or update game state from any component.
- When adding a new game mode, create a component under `src/game/`, expose a runner component, and add a corresponding case in `App.tsx`.
- Run the appropriate Playwright suite after changes to ensure cross‑platform stability.

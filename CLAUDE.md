# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

"Lonesome Road" is a Fallout-themed, text/UI-driven game built with Vite + TypeScript (vanilla, no UI framework). It is early-stage: the game model lives in `src/state/` and `src/systems/`, while `src/main.ts`, `src/counter.ts`, and `src/style.css` are still the unmodified Vite starter template (they also reference `./assets/hero.png`, `typescript.svg`, `vite.svg`, which don't exist in `src/assets/`, so `src/main.ts` won't resolve its imports until replaced).

## Commands

- `npm run dev` — Vite dev server
- `npm run build` — `tsc && vite build` (typecheck, then bundle)
- `npm run preview` — serve the production build
- No test runner or linter is configured. Typecheck alone with `npx tsc`.

TypeScript is strict with `noUnusedLocals`/`noUnusedParameters`, `verbatimModuleSyntax` (use `import type` for types), and `erasableSyntaxOnly` (no `enum`, parameter properties, or namespaces — use `as const` objects instead, as `src/state/types.ts` does).

## Architecture

- `src/state/types.ts` — the central data model. `GameState` (versioned, holds `Player`) plus `Weapon`, `Armor`, `Item`. Enum-like categories (damage types, damage effects, armor types, item types) are `as const` records whose `keyof` yields the key union types (e.g. `DamageTypeKey`). Item effects are a discriminated union derived from the `EffectTypes` map. Fields prefixed `true_` (`true_cost`, `true_damage`, `true_weight`) are base values, presumably before modifiers.
- `src/systems/` — game logic as pure-ish functions over `GameState` (e.g. `leveling.ts`: `levelFromXp`, `gainXp`). Several `// TODO`s mark planned work (screen state, messages, max HP on level-up).
- `src/assets/*.json` — static game data (`items.json`, `achievements.json`). Their shape (e.g. `name/description/cost/weight`, grouped by category such as `supplies`) does not yet match the `Item`/`Weapon`/`Armor` interfaces in `types.ts` (`id`, `true_cost`, etc.), so a loader/mapping layer is needed when wiring them in.
- The app mounts into `#app` in `index.html`, entry `src/main.ts`.

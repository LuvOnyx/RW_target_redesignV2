# AGENTS.md

## Cursor Cloud specific instructions

This repo is a **FiveM resource** (`ox_target` redesign): Lua game logic at the root
(`client/`, `server/`, `config.lua`, `fxmanifest.lua`) plus a **React + TypeScript + Vite**
NUI overlay in `web/`. The Lua side has no build step (interpreted by the FiveM FXServer).
The only buildable/runnable component in this environment is the `web/` NUI app.

### Scope in Cursor Cloud
- A full end-to-end run requires a FiveM FXServer + `ox_lib` + a GTA V/FiveM game client
  connecting on UDP/TCP `30120`. None of those (server binaries, `server.cfg`, `ox_lib`,
  the game) exist in this repo or can run in the cloud VM, so end-to-end FiveM testing is
  **not possible here**. Develop and verify the `web/` NUI instead.

### web/ NUI app
- Package manager is **Bun** (`web/bun.lock`). Bun is installed in the VM at `~/.bun/bin`
  (added to PATH via `~/.bashrc`). Run all commands from `web/`.
- Commands (see `web/package.json`): `bun run dev` (Vite dev server, port `5173`),
  `bun run build` (`tsc -b && vite build` → `web/dist/`), `bun run lint` (eslint),
  `bun run preview`. There is **no test framework/script** configured.
- `bun run lint` currently reports pre-existing errors in the committed source
  (`no-explicit-any`, etc.). These are not environment problems; do not "fix" them unless asked.
- `web/dist/` is committed and is what `fxmanifest.lua` serves as `ui_page`. Running
  `bun run build` rewrites those hashed artifacts — avoid committing the regenerated `dist/`
  unless an intentional UI change is being shipped.

### Demoing the NUI in a browser (non-obvious)
- The UI only renders inside a FiveM NUI: `web/src/api/fivem.ts` gates everything on
  `window.GetParentResourceName` being a function. In a plain browser `isNui` is false, so
  no message listeners attach and the overlay never shows.
- To preview/demo in a browser, simulate the NUI: define
  `window.GetParentResourceName = () => 'ox_target'` **before** the bundle loads, then drive
  the UI with `window.postMessage({ eventName, payload }, '*')` using events
  `mkst/config` (`{color}`), `mkst/visible` (`{state}`), `mkst/setTarget`
  (`{options, zones}`), and `mkst/leftTarget`.
- The body is transparent (overlay), so use a non-transparent page background to see it.
  FontAwesome icons load from a remote CDN and may not render if the CDN is blocked/slow.

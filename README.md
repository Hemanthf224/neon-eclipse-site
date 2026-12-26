# Neon Eclipse 2099

A browser-based 3D cyberpunk city game. Explore the rain-soaked streets on foot or take a car or bike for a drive.

## Play

Use a modern desktop browser with WebGL2 enabled. The first visit downloads game assets; later visits can reuse the browser cache. To play locally, serve the repository root over HTTP. Play online: [Neon Eclipse 2099](https://hemanthf224.github.io/neon-eclipse-site/).

## Controls

WASD moves or drives; mouse or arrow keys aim. Shift sprints or boosts; Space jumps or brakes.

F enters or exits the nearest vehicle. C changes camera, H sounds horn, B toggles wipers, X repairs while stopped and clears, and L provokes police.

Right mouse aims; E interacts; Q disrupts a drone. Click or hold J to attack, 1-4 selects weapons, R reloads, V hides the weapon, and P pauses.

## Source and rebuild

The web build uses `index.html`, `game.js`, and `assets/`. `source/` contains the code, assets, build scripts, tests and detailed technical notes in `source/README.md`.

With Node.js and npm installed, run `npm ci` in `source/`. Run `node site-build.cjs` there to build the website. `npm run build` instead creates the standalone `Neon Eclipse.html`.

## Notes

Browser saves are scoped to the browser profile and origin, so local saves may not appear on the deployed site. Performance varies by hardware; use the in-game render setting if needed. See the license notices in `source/` for bundled dependencies.
## Neon Skyverse

[Play the story](https://hemanthf224.github.io/neon-eclipse-site/skyverse/) · [Start in Brooklyn](https://hemanthf224.github.io/neon-eclipse-site/skyverse/#free)

[Source and controls](skyverse-source/)

[Ride Westbank in first person](https://hemanthf224.github.io/neon-eclipse-site/skyverse/#ride)

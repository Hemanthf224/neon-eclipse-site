# Neon Eclipse 2099

A browser-based 3D cyberpunk city game. Explore the rain-soaked streets on foot or take a car or bike for a drive.

## Play

Open `index.html` in a modern desktop browser with WebGL2 enabled. The packaged game is self-contained. The first load can take time because it includes its assets. Play online: [Neon Eclipse 2099](https://hemanthf224.github.io/neon-eclipse-site/).

## Controls

WASD moves or drives; mouse or arrow keys aim. Shift sprints or boosts; Space jumps or brakes.

F enters or exits the nearest vehicle. C changes camera, H sounds horn, B toggles wipers, X repairs while stopped and clears, and L provokes police.

Right mouse aims; E interacts; Q disrupts a drone. Click or hold J to attack, 1-4 selects weapons, R reloads, V hides the weapon, and P pauses.

## Source and rebuild

`index.html` is the standalone build. `source/` contains the code, assets, build scripts, tests and detailed technical notes in `source/README.md`.

With Node.js and npm installed, run `npm ci` and then `npm run build` in `source/`. The output is `Neon Eclipse.html` there. To update the site, copy a verified build to the root as `index.html`.

## Notes

Browser saves are scoped to the browser profile and origin, so local saves may not appear on the deployed site. Performance varies by hardware; use the in-game render setting if needed. See the license notices in `source/` for bundled dependencies.
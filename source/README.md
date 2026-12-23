## Full-resolution Windows launch
Open Play Neon Eclipse.cmd beside Neon Eclipse.html to request the high-performance GPU in Edge. This creates an isolated browser profile in %LOCALAPPDATA%\NeonEclipse\EdgeProfile. Saves in the original browser stay separate. Open the HTML directly for previous saves. No system graphics settings change.
Press F3 for live frame rate and render size. Default 100% uses the full browser viewport at the configured pixel ratio without adaptive downscaling. The manual 70% option remains optional. The Three.js game updates cockpit navigation when its texture refreshes, skips redundant HUD writes and caches a ZzFX crash sound.
## Midnight renderer
The game uses WebGL2 and is self-contained after building. The default DPR follows the display between 1 and 1.5. F3 shows the actual framebuffer size. The full-quality mode has no automatic resolution reduction. No online services or paid jobs are required.

### Rebuild
Install dependencies with npm ci and run npm run build. The result is Neon Eclipse.html in the source folder. Keep the optional Windows launcher beside the HTML. Open the HTML directly to reuse saves from a previous run in the same browser and path.

### Graphics modules
- SceneEnvironment.tsx sets up low indigo hemisphere lighting, a directional key, local inverse-square cyan and magenta lights, fog, a sky gradient and a 768 × 512 planar reflection. Only one amber streetlamp casts a 2048 shadow map. It refreshes at about 10 Hz.
- CyberShaders.ts provides hologram scanlines, parallax room shading, roughness variation for metal and animated wet-road functions. The road approximates dielectric reflections with procedural roughness from 0.05 to 0.82 and ripple distortion. Sidewalks use normal and roughness maps.
- CityProps.tsx draws instanced cables, vents, steam, skyline, aviation beacons, lamp shafts, rain and block-level sign and glow batches. The game loop owns the existing traffic, collision physics and reusable debris buffer.
- PostProcessing.tsx runs the native Three.js renderer with zero multisampling. It thresholds linear HDR highlights at 1.0 and combines four blur levels at intensity 1.32. The final pass combines depth-based screen-space occlusion, chromatic aberration, ACES at 1.1 exposure, vignette and noise. Hands and cockpit render separately for clarity. Devices without floating-point color targets use direct rendering.
- FiberEffects.tsx is an optional React Three Fiber component for a separate Canvas integration. Mount PostProcessing inside a Canvas with dpr={[1,1.5]} and gl={{antialias:false}}. It uses @react-three/postprocessing and N8AO. Use only one compositor per scene. The offline game runs the native version. The Fiber component was bundle-tested only.

### Performance tests
Run node downtown.cjs and node collision-gpu.cjs separately on Windows with Edge. They use temporary profiles and request the high-performance GPU. They measure requestAnimationFrame callbacks over short pursuits that include stops and impacts. Each impacts pair reports remaining hull percentage and longest interval in ms in a 12-frame window. Results vary with machine load, route and display.
For the current version, run node repeat.cjs in the source folder after building. It measures two 8.5-second downtown pursuits and one 8.5-second barrier pursuit at 1920 × 1080. Set SNAPSHOTS=1 to capture the cockpit after each test.
The RTX 5060 Laptop in Edge averaged 59.78 and 59.55 FPS downtown and 59.54 FPS on the barrier route. The 95th percentile intervals were 17.0, 17.0 and 16.8 ms. Impact windows peaked at 33 and 34 ms downtown and 17 ms at the barrier. Neither downtown sample had a frame of 50 ms or more. The barrier run had one such interval outside its impact windows. These are short runs and do not guarantee a locked 60 FPS.

### Frame pacing update
frame-budget.js batches vehicle effects and skips geometry outside each view. The rendering path keeps the full HDR stack, original road reflection and rear camera settings, traffic and pixel ratio. Windshield droplets are instanced, with independent wiper and damage layers. Damage deformation uses precomputed displacement data and per-vehicle vertex buffers.


# Neon Eclipse 2099
Open Neon Eclipse.html in desktop Edge or Chrome with WebGL2 enabled. No server or downloads required. Click New Run and hold J to fire at the ambush. Follow yellow diamonds and use the radar to navigate around blocks. Cyan squares are cars and orange squares are motorcycles. Red marks indicate drones.

WASD moves or drives. Shift sprints, Space jumps. Aim with mouse or arrows. Click or hold J to attack, R reloads. 1–4 select pistol, SMG, railgun or katana. Q jams a nearby drone for seven seconds with a ten-second cooldown. Hold the right mouse button to focus your aim. F mounts the closest marked vehicle or dismounts at low speed. E interacts within six metres. Click the numbered buttons in the displayed order to hack. P pauses and switches between 70% and 100% resolution.

Mission checkpoints and Save & Quit store progress, position, parked vehicle locations and angles and implant choice in browser local storage. Health and ammunition reset on load. Keep the same file path and browser profile. New Run replaces the checkpoint.

## Driving
On a new run, press F at the start for the sport bike or walk ahead to the red Hypercar on your right and press F. The Grand Coupe is behind you and the Café Racer is farther up the street on the right. Older saves keep parked locations. Cyan radar squares mark cars and orange squares mark bikes. Clear the drones first if you want to follow the story.
First person is the default. C switches between the cockpit and chase camera. H sounds the horn. WASD or the arrow keys control acceleration, braking, reverse and steering. Use Shift for boost. Hold Space to brake, then F to dismount. The dashboards show speed, automatic gear and simulated RPM. The car has an in-dash street radar. The wheel can partially obscure the instruments in a turn.
Vehicles have speed-sensitive turning, drag, automatic shifting and simplified contact checks. Nearby drivers slow down for obstructions and can move aside for your horn. Pedestrians pause, step away or run from approaching vehicles, horns and gunfire. Story characters remain at their mission points. The simulation follows fixed lanes and uses approximate collisions, so intersections, parked vehicles and pedestrians can still overlap. Impacts now affect bodywork and performance.
street.js updates local decisions at 10 Hz. gear.js builds both first-person views, animated grips, instruments and steering. Cars share one cabin design. Both motorcycles use a shared handlebar design with different tank colors.

## Mirrors, rain and chases
Enter a car with F. Use C for the cockpit. B cycles between automatic, fast and off. Auto responds to speed. The three mirrors sample different regions of one live rear camera. To reduce work they refresh at roughly 6–9 Hz, independently of the windshield and main view. Rear scenery and crowds are simplified.
Press L while driving to provoke a patrol. Hard crashes, sustained driving above about 94 km/h, or firing a gun outside combat also attract police. Up to three units pursue you with sirens, lights and radar markers. Break sight and keep your distance for eight seconds to escape. A patrol can arrest you after four seconds nearly stopped nearby. An arrest costs up to 50 XP and returns you to Kowloon.
A crash reduces hull integrity based on closing speed. Significant hits cause sparks, camera shake, damaged front bodywork and windshield cracks. Cars smoke at low integrity. Damage reduces acceleration and top speed. Stop clear of police and press X to repair. Damage and parking locations persist with a checkpoint, but active pursuits do not. Vehicle damage is approximate. Deformation is concentrated on front panels, and there is no full rigid-body or soft-body simulation.
glass.js renders the rear camera, rain, cracks and wiper paths. pursuit.js handles patrol routing, escalation, arrest, escape and car panel deformation.

## Source
Run npm ci then npm run build with Node 22+ to regenerate the standalone HTML. Publish that file alone as index.html on any static host. shell.html holds the interface. build.cjs bundles game.js and Three.js using esbuild. game.js generates seeded scenery with instanced geometry, canvas signs, additive lighting and rain. The frame loop handles movement, combat, radar and scripted missions. Web Audio synthesizes effects.

## Validation and limits
Edge smoke test at 800 × 480 covered launching from disk, firing through the ambush, pausing, saving and continuing. A seeded allied checkpoint tested the Spire hack and reaching the three ending choices. Run node test.cjs with Edge installed to repeat. No full campaign playthrough or long-duration performance test.
Compact arcade vertical slice. Four named zones share one street grid. Fixed rainy night, exterior locations, simple geometric models, scripted encounters and text endings. Some props and projectiles lack collision checks. Camera can clip near walls. No streaming, interiors, voice acting or advanced physics.

## Expanded city edition
Reload the HTML after an update. V toggles your weapon model. Rendering at 100% includes wet asphalt reflections. Select 70% in the pause menu to disable reflections and reduce resolution.
The 12 by 12 grid has 144 blocks, 312 traffic cars and 690 ambient pedestrians on repeating routes. The added streets are for free roaming. Story missions remain in the original area. assets.js loads six textured, rigged people and two sports cars from embedded GLB assets. Pedestrian rigs are pooled and cars use simplified meshes at distance. Traffic outside the nearby simulation follows repeating routes. Buildings and people repeat. Run node views.cjs for seeded camera checks at a storefront, the start, the outer grid and inside the car in Edge.


## Model credits
Vinish.Dev, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/
- https://vinish.dev/free-3d-models/people — Casual Man, Casual Woman, Business Man, Business Woman and Doctor. Adapted shading and animation timing.
- https://vinish.dev/free-3d-models/sports-cars — Hypercar and V12 Grand Coupe. Simplified and merged geometry, removed interior parts, changed paint, glazing and lighting. Nearby wheels rotate and steer.
- https://vinish.dev/free-3d-models/sci-fi-weapons — Plasma Pistol, Pulse SMG, Railgun, Energy Blade.
- https://vinish.dev/free-3d-models/robots — Quadcopter Drone.
- https://vinish.dev/free-3d-models/motorcycles — Sport Motorcycle and Cafe Racer.
- https://vinish.dev/free-3d-models/skyscrapers — Glass Office Tower, Hotel Tower and Residential Tower.
- https://vinish.dev/free-3d-models/people — Soldier.
These models were adapted with geometry reduction, material changes, placement and animation. gear.js loads the weapon, drone, rider, bike and tower models. The gloved hands, first-person weapon motion, recoil, blade sweep and cell exchange are authored in code. Fingers use fixed grip poses and may intersect the weapons. ads.png is original fictional street advertising made with the built-in imagegen tool using ads-prompt.txt.
The original GLBs are bundled for offline use. Preserve the credit and license links when sharing.
The offline file embeds the scans, models and faces. The first load can take a few seconds. materials.js prepares shared tower, storefront, pavement and face maps once on load. The shader in game.js blends worn paint, wet road reflections, surface normals and pools of streetlight. Sidewalk shadowing is baked. Pedestrians have soft projected shadows approximated from streetlight positions. These are not ray-traced or full silhouette shadows. Facial proportions and textures are updated on the existing rigs. The faces have no mouth animation. The city still repeats buildings.
Poly Haven CC0 texture sources
- https://polyhaven.com/a/worn_asphalt (color and OpenGL normal)
- https://polyhaven.com/a/concrete_tile_facade
- https://polyhaven.com/a/concrete_wall_004
- https://polyhaven.com/a/rectangular_paving
- https://polyhaven.com/a/rectangular_facade_tiles
The original four fictional faces are in faces.png in the source archive. The built-in imagegen tool created this atlas using face-prompt.txt. All images are bundled by build.cjs.



## Local office lighting update
The game draws glass highlights, slatted blinds, office furniture and lighting into the four existing facade textures at startup. No online renderer or account is needed.
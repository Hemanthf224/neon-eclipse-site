[Play the story](https://hemanthf224.github.io/neon-eclipse-site/skyverse/) · [Start in Brooklyn](https://hemanthf224.github.io/neon-eclipse-site/skyverse/#free)

# The Thread Between Worlds

This update adds a hinged apartment door, a walkable stairwell, 72 new blocks in the north, Meridian Terminal, more detailed brick, road and vehicle materials, weather effects, an original instrumental, and a rescue scene with two power-routing outcomes. A new compass, the gold minimap marker, dialogue replies and the field notes help you navigate the campaign. The story, free play and bicycle saves keep their original keys. Chapter replay uses its own save.

## Chapter 1 and running

1. Open Skyverse in a desktop WebGL2 browser. Press Enter during the introduction. Existing players resume automatically. To replay the opening without replacing a campaign, press Esc, then select Field notes, Chapter select and First Day. Use Esc and Resume main checkpoint to leave replay.
2. Move with WASD and turn with the mouse or arrow keys. Walk to the wardrobe on the left and press E. Confirm with E or pick a different shirt. Walk across to the laptop, press E and listen to Amara’s story through the text. Choose a question or press E to advance.
3. Go to the center door and press E. Watch the door swing open, walk through, descend the stairs and follow the lobby exit to Copper Row. Walk to Mum, read the bubble above her and press E. Reload the page to verify your checkpoint.
4. Hold Shift and W on the street. The stamina bar falls and the camera widens. Press Space while sprinting to carry speed into a jump. Let go to recover. Caps Lock or the Run lock button in Esc toggles running. Reduced motion disables the sprint lines and lens kick.
5. M opens transit when outside on foot. Select Go to story stop to reach Jo. E opens the conversation. Let Jo drive or take the wheel. Walk up to the car, press F to board and use W if driving. Press F when parked at Lumen Institute.

## Traversal, story and graphics

Finish the mural and tunnel circuit. Fit the prototype and press T to transform. U cycles suits. Jump with Space and hold W and right mouse to link tethers. Release on the upswing. Press Space in the air for a trick, and use a direction to vary it. Keep W held against a wall after a jump to run up it. Use M and the story stop to return to the training route.

At Breakwater choose Qualifying and hold W through one timed lap. Use Z and E for scans, and transform before using rooftop relays. The Foundry choice gives immediate aid or credits. The last circuit lets you confirm or change the routing before going home with Jo. Use M to revisit the terminal after the ending, take a neighborhood job or enter one of the pocket worlds.

G cycles quality, K changes style, Y changes weather and N toggles the music. Stand still on Copper Row in daylight with the High preset. Press F7 once to see the base material, then seven more times to compare normal maps, roughness, soft shadows, ambient occlusion, volumetric light, bloom and ACES. Each step keeps the camera in place. This comparison controls the road, facade relief and lighting pipeline. Other objects retain their own materials. Scenes with bright sky gaps show the shafts best. Night and rain use the lamp cones. Audio starts after a key press or click. The original track is Rooftop Radio, composed with Sound and encoded locally as Opus. Browsers lacking WebM audio decoding retain the existing swing score.

## Reproducing the checks

With the existing Vite dependencies available, run `npm run check`, `npm test`, `node tests/save.cjs` and `node tests/harbor.cjs`. To build the single file, run `npm run build` then `node offline.mjs`. For a web build in PowerShell, set `$env:WEB_BUILD=1` and run `node_modules/.bin/vite.cmd build --outDir web`. Serve web on localhost. Clear WEB_BUILD before building the offline version.

The browser checks use an existing Edge and Playwright Core installation and isolated test profiles. Run `node campaign.cjs <url>` for the complete story with transit, the Jo passenger option, qualifying, Transit ending and replay isolation. Run `node firstact.cjs <url>` for the manual driving path and swing timing. The Homes check in `node ending.cjs <url>` starts from a chapter 14 checkpoint. Run `node layers.cjs <url>` for the seven rendering steps, audio decode and frame timing. Run `node physics.cjs` and `node physics.cjs ride` against the local web build for collision, swing, traffic, car and bicycle checks. Frame samples are measured with requestAnimationFrame in a browser viewport, and do not guarantee hardware frame rates.



In chapter 3, take the paint kit and use E at the wall to paint your tunnel mark. Choose Copper or Mint to customize the first suit. Finish the circuit and press T after fitting the prototype. For an on-foot launch, jump then hold W and right mouse. Use A or D to bias the next anchor. Release on the upswing, or press Space for a vault. Run `node firstact.cjs <served-url>` in an isolated test profile to check this route.

New games open with Act I, A Bite and a Burden. Press Enter or click New Story to skip the two opening shots. Walk to the wardrobe, read Amara’s message and leave the apartment. Existing campaign checkpoints resume automatically. Test the opening and checkpoint reload with `node storycheck.cjs` followed by the served URL.

[Ride Westbank](https://hemanthf224.github.io/neon-eclipse-site/skyverse/#ride) starts on a pedal bicycle with its own save. In the story or free play, cycle O until BICYCLE appears, then B to summon and F to mount. BIKE is the motorcycle. Pedal straight to the Westbank relay, then press E to open Amara’s message and choose Go home to start or resume the campaign. W pedals, A/D steer, Shift boosts, S brakes. Release and press S again at rest to reverse. V switches cameras and F dismounts at low speed. Use Esc for the story. Test with node physics.cjs ride.

Free play uses a separate save. Use Transform or T and M for the six Westbank stops, neighborhood jobs and crossing challenges. Use Esc to go back to the story. For the first-person camera, use O to select BIKE, then B, F and V.

# Neon Skyverse • The Thread Between Worlds

Open **Neon Skyverse.html** directly in desktop Edge or Chrome with WebGL2 and hardware acceleration. Keep the file at the same path and use the same browser profile for local saves. The standalone copy embeds its assets. Wait for the apartment to appear, then click the game for audio. No network, subscription, plugin or installation is required.

### First day
1. Walk diagonally forward and left with W and A. Stand in the wardrobe ring. Press E to talk or inspect and E again to accept, or click an option. Read the laptop on the right and use the door in the middle.
2. Outside, meet Nira. Press M and choose **Story stop** for optional transit on foot. Esc closes conversations. You can explore without accepting the next job.
3. Meet Jo and accept the driving lesson. Walk towards the coupe and press F. Follow the three gates straight ahead with W. Ease off as you approach campus. The lesson limits speed near the destination. Brake with S and exit with F within 10 m at under 18 km/h. Reloading mid-lesson restarts it at Jo’s.
4. Meet Dr. Rook. Collect both components and link the numbered pads in the displayed order. Accept the prototype. Press T to transform in place. Until this point T is locked.
5. Travel to the training roof. Accept the lesson, jump, then hold W and right mouse. Look along an avenue. Hold to chain, release to coast. Face a building squarely. Jump towards the wall from a few metres away and keep W held until you land on the roof. For the following escort, press T to walk as a civilian, stay with the cart and walk north to the ring.

### Controls
- WASD moves. Drag to look or use left and right arrows to turn. Space jumps or performs an air trick. Shift sprints or zips. Right mouse or E tethers. Ctrl dives. C slows time. U changes suit. T switches identity after the unlock.
- Left mouse or R attacks. Q strikes. Z opens optics, then 1–4 trigger hacks. X cancels a legacy activity. F boards or exits. O selects a vehicle and B calls it. Jo’s coupe unlocks after the lesson. V changes camera distance. W/S accelerate or brake and reverse. A/D steer. Space drifts. Shift boosts.
- M opens transit outdoors on foot. Choose Breakwater GP and walk up to the gate. E opens Practice, Qualifying and Grand Prix. Hold W after the countdown, A/D to take a line, S or Space to brake and X to retire. Qualifying advances chapter 7. Grand Prix is three laps with four rivals.
- Esc opens save, accessibility, sound and restart settings. Y changes weather. G on foot changes quality. K changes rendering style. P opens photo mode. H mutes audio. N toggles the swing score. The music symbol in the FPS readout shows when the score is enabled by the tether.
- Checkpoints use local browser storage. Private browsing, moving the file and clearing site data can lose access. The story and other editions use separate progression keys. Legacy relay collectibles may be shared with earlier builds on a shared web origin.

### Development
In the local project with dependencies present, run `npm run dev`. For an offline release run `npm run build` and then `node offline.mjs`. Run `npm test`, `node tests/harbor.cjs`, and `node tests/save.cjs`. Run `node journey.cjs` from the project after building for the Edge smoke test. It uses Playwright Core, an isolated profile, timed inputs and screenshots. Input timing can vary by hardware. 

For the web build set WEB_BUILD=1 in the environment and run vite build --outDir web using the project Vite executable. Serve the web folder over HTTP. Run node physics.cjs against that local build and node brooklyn.cjs with the hosted URL ending in a slash to test the site.

## Art credits
The storefront, pavement and residential window atlases are original generated materials. See [the texture prompts](src/art/Texture-prompts.md). The courier van is made from geometry in this project.

Story panel from the supplied Neon Skyverse production pack. Original procedural streets and architecture.

Vinish.Dev models from the local Neon Eclipse art collection under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Adapted scale, materials, poses, animation timing and vehicle transforms.
- [People](https://vinish.dev/free-3d-models/people) · Casual Man, Business Woman, Business Man and Casual Woman
- [Sports cars](https://vinish.dev/free-3d-models/sports-cars) · V12 Grand Coupe and Hypercar
- [Motorcycles](https://vinish.dev/free-3d-models/motorcycles) · Sport Motorcycle

[Concrete Wall 004](https://polyhaven.com/a/concrete_wall_004) by Poly Haven, CC0. [Worn asphalt](https://polyhaven.com/a/worn_asphalt) by Poly Haven, CC0. Fictional street posters from the Neon Eclipse project. Preserve attribution when sharing. Library license notices are included in THIRD-PARTY.txt.

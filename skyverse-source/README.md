[Play the story](https://hemanthf224.github.io/neon-eclipse-site/skyverse/) · [Start in Brooklyn](https://hemanthf224.github.io/neon-eclipse-site/skyverse/#free)

In chapter 3, take the paint kit and use E at the wall to paint your tunnel mark. Choose Copper or Mint to customize the first suit. Finish the circuit and press T after fitting the prototype. For an on-foot launch, jump then hold W and right mouse. Use A or D to bias the next anchor. Release on the upswing, or press Space for a vault. Run `node firstact.cjs <served-url>` in an isolated test profile to check this route.

New games open with Act I, A Bite and a Burden. Press Enter or click Begin Story to skip the two opening shots. Walk to the wardrobe, read Amara’s message and leave the apartment. Existing campaign checkpoints resume automatically. Test the opening and checkpoint reload with `node storycheck.cjs` followed by the served URL.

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

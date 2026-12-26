import { Run, V, clamp, state } from "../runtime";
import * as T from "three";
import "./voices.css";
export const places = [
  "Copper Row • Apartment 7B",
  "Jo’s Garage",
  "Lumen Institute  /  Tunnel 06",
  "The workshop • Prototype bay",
  "Copper Row • Rooftops",
  "Saffron Junction",
  "Breakwater GP",
  "Night Quarter",
  "Foundry",
  "Painted Bay",
  "SkyVerse Heights",
  "Tideglass • Council Hall",
  "Observatory • Gate network",
  "Lumen Harbor • Uplink",
  "Meridian Station • The other side",
];
export const cast = [
  [
    "Mum",
    "I kept your seat by the window.",
    "You heard it too?",
    "For twelve years. I used to wait for that bell. Now I wait for you to come home.",
  ],
  [
    "Jo",
    "You bring the paints? Good. Hop in.",
    "Why did you quit driving trams?",
    "I shut the doors on an empty platform. In my mirror there were forty people still waiting. One day I’ll finish that route.",
  ],
  [
    "Dr. Mae Rook",
    "It’s the same street, four seconds apart.",
    "So which clock is wrong?",
    "Neither. Your paint crosses both streets. If the tunnel hums, put the can down.",
  ],
  [
    "Dr. Mae Rook",
    "Hold out your wrist. Slowly.",
    "Will it take me to Jo?",
    "Only if you get the timing right. The suit reads tension. You’re the one who has to let go.",
  ],
  [
    "Echo-Kite",
    "Look past the ledge, Ish. You’ve got this.",
    "What if I miss?",
    "Don’t fight the drop. Keep W held, catch another line, then jump toward a wall. Hold W all the way to the roof.",
  ],
  [
    "Nira Vale",
    "Ice packs are melting. Can you lead me?",
    "Who’s first on our route?",
    "Mr. Rahman, third floor. He always sends the box back with oranges. Stay close to my cart until the blue stop.",
  ],
  [
    "Amara Sen",
    "One clean lap. I’ll record the signal.",
    "What does the car have to do with Jo?",
    "Same receiver as his coupe. Hold W in Qualifying. I need readings from every bend.",
  ],
  [
    "Amara Sen",
    "See that reflection? The station’s gone.",
    "What am I looking for?",
    "Three clocks running backwards. Switch on Z and scan each with E.",
  ],
  [
    "Sol Nex",
    "Every blackout buys us one more train.",
    "You knew about the clinic?",
    "I know every name on that train. I should have asked for the names at the clinic too. The relay is north of here.",
  ],
  [
    "Jo",
    "Keep the ticket. Look at the back.",
    "Uncle Jo?",
    "The light is breaking up. Take the prism to the pier. I’ll meet you at the last stop.",
  ],
  [
    "Echo-Kite",
    "The second skyline is coming through.",
    "Where’s the signal clearest?",
    "Up high. Three rooftops, one frequency. Use the suit.",
  ],
  [
    "Amara Sen",
    "I can hear a driver counting passengers.",
    "Play it again?",
    "Listen. Jo says “Everybody off before me.” Your uncle hasn’t changed.",
  ],
  [
    "Echo-Kite",
    "Three gates. One safe passage.",
    "How long have we got?",
    "Until the next train reaches the bend. Scan with Z, then lock each gate with E.",
  ],
  [
    "Echo-Kite",
    "I’ve got the near end. Catch the far one.",
    "How will I know when to swing?",
    "Listen for the chime above the observatory. Head north, jump, then hold the line. I’ll keep the gate steady.",
  ],
  [
    "Jo",
    "Last stop, Ish. You came for me.",
    "Can we go home?",
    "Your mum’s been waiting. And I think we still have a mural to finish.",
  ],
];
export function voice(n: number, i: number, choice: string) {
  if (!n && i === 1)
    return [
      "Amara Sen",
      "Ish, listen at four seconds. That’s your mum.",
      "Where did you record this?",
      "Tunnel 06. The timetable on the wall is twelve years out of date. The recording is from this morning.",
    ];
  if (n === 11 && i === 1)
    return [
      "Dr. Mae Rook",
      "No more secrets. Take the key.",
      "What did you hide?",
      "I signed the closure order. Jo kept the train moving anyway. I’m done deciding who gets to cross.",
    ];
  if (n === 11 && i === 2)
    return [
      "Nira Vale",
      choice === "Transit"
        ? "People from the tram brought ice for the clinic."
        : "All twelve fridges stayed on. Thank you.",
      "Are you coming with me?",
      "Someone has to keep the lights on here. Come back with two cups of tea and your uncle.",
    ];
  if (n === 2 && i > 0)
    return [
      "Jo",
      "One last line, then we sign it together.",
      "What colour?",
      "You choose. I’ll hold the light.",
    ];
  return cast[n];
}

export function captions(r: Run) {
  const host = document.createElement("div");
  host.id = "captions";
  host.innerHTML =
    '<div id="arrival"></div><div id="bubble"></div><div id="effort"><b></b><i></i></div><div id="pedLabel"></div><div id="rush"></div><div id="way"></div>';
  document.querySelector("main")!.append(host);
  const [arrival, bubble, effort, ped, rush, way] = Array.from(
    host.children,
  ) as HTMLElement[];
  const vector = new V();
  let prev = "",
    seen = "",
    until = 0,
    nearby = -1,
    phrase = "",
    start = 0;
  const above = (el: HTMLElement, p: T.Vector3, h: number) => {
    vector.copy(p);
    vector.y += h;
    vector.project(r.camera);
    el.hidden =
      vector.z > 1 ||
      vector.z < -1 ||
      Math.abs(vector.x) > 1 ||
      Math.abs(vector.y) > 1;
    if (!el.hidden) {
      el.style.left = clamp(50 + 50 * vector.x, 14, 86) + "%";
      el.style.top = clamp(50 - 50 * vector.y, 18, 86) + "%";
    }
  };
  return {
    destroy() {
      host.remove();
    },
    update(
      n: number,
      i: number,
      title: string,
      sites: [string, number, number][],
      actor: T.Object3D | undefined,
      choice: string,
      target: T.Vector3,
      guide: boolean,
      free: boolean,
    ) {
      const s = state();
      host.hidden =
        s.photo ||
        !!s.mission ||
        r.lockedUI ||
        r.racing ||
        r.paused ||
        !!document.getElementById("origin");
      if (host.hidden) return;
      let nearest = -1,
        min = 13 ** 2;
      if (!r.indoor)
        sites.forEach(([, x, z], j) => {
          const d = (r.p.x - x) ** 2 + (r.p.z - z) ** 2;
          if (d < min) {
            min = d;
            nearest = j;
          }
        });
      const place = nearest === -1 ? "" : sites[nearest][0];
      const key = n + "/" + r.indoor;
      if (
        prev !== key ||
        (nearest !== nearby && nearest >= 0 && r.t > until + 0.65)
      ) {
        arrival.innerHTML =
          "<small>" +
          (free
            ? "FREE PLAY"
            : String(n + 1).padStart(2, "0") + "　/　" + title) +
          "</small><strong>" +
          (r.indoor ? "Apartment 7B" : place || places[n]) +
          "</strong>";
        prev = key;
        nearby = nearest;
        until = r.t + 2.6;
      }
      arrival.hidden = r.t > until;
      arrival.style.opacity = String(clamp((until - r.t) * 2, 0, 1));
      const talk = actor && actor.position.distanceToSquared(r.p) < 88;
      bubble.hidden = true;
      ped.hidden = true;
      if (talk && actor) {
        const lines = voice(n, i, choice);
        const id = n + "/" + i;
        if (seen !== id) {
          seen = id;
          start = r.t;
        }
        const line =
          lines[0] + (r.t - start < 6 ? "<span>" + lines[1] + "</span>" : "");
        if (phrase !== line) {
          bubble.innerHTML = phrase = line;
        }
        above(bubble, actor.position, 1.06);
      } else if (r.byName && !r.indoor && !r.car && r.ground) {
        ped.textContent = r.byName;
        above(ped, r.byPos, 2.18);
      }
      const sprint = r.sprinting && !r.car;
      effort.hidden = (!sprint && r.stamina >= 0.999 && !r.runLock) || !!r.car;
      effort.firstElementChild!.textContent =
        (r.tired ? "RECOVER" : r.runLock ? "RUN LOCK" : "SPRINT") +
        "  " +
        Math.ceil(100 * r.stamina);
      (effort.lastElementChild as HTMLElement).style.transform =
        "scaleX(" + r.stamina + ")";
      rush.hidden = !sprint || r.reduced || r.indoor;
      way.hidden = !guide || r.p.distanceToSquared(target) < 11;
      if (!way.hidden) {
        const angle = Math.atan2(target.x - r.p.x, r.p.z - target.z) - r.yaw;
        way.innerHTML =
          '<i style="transform:rotate(' +
          angle +
          'rad)">↑</i> ' +
          Math.ceil(r.p.distanceTo(target)) +
          " m";
      }
    },
  };
}

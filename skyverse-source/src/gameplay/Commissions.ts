import { Run, V, basic, part } from "../runtime";
import * as T from "three";

// District jobs share one marker and only the current step is queried.
export const jobs = [
  {
    name: "The missing parcel",
    from: "Nira",
    story:
      "A parcel for the upstairs neighbors landed at the coffee stand. Please bring it to our building.",
    stops: [
      [-40, 82],
      [-40, 68],
    ],
    steps: ["Pick up the blue parcel", "Leave it at number 7B"],
  },
  {
    name: "Last basket",
    from: "Saffron co-op",
    story:
      "The storm blew our delivery tags down the street. Bring both back before the market closes.",
    stops: [
      [40, 24],
      [40, 36],
      [40, 15],
    ],
    steps: [
      "Collect the orange tag",
      "Collect the teal tag",
      "Return to the market",
    ],
  },
  {
    name: "A voice in the pipes",
    from: "Jo",
    story:
      "A maintenance drone got stuck relaying the same distress call. Find its two coils and reset the street relay.",
    stops: [
      [-160, -15],
      [-160, -30],
      [-160, -55],
    ],
    steps: ["Find the receiver", "Recover the coil", "Reboot the relay"],
  },
  {
    name: "Postcards from the bay",
    from: "Amara",
    story:
      "Follow the canal markers to reconstruct the path of the lost tram. I’ll pin it to the gallery wall.",
    stops: [
      [120, 62],
      [120, 40],
      [120, 19],
    ],
    steps: [
      "Trace the bridge",
      "Record the reflection",
      "Sign the gallery register",
    ],
  },
];
export function commissions(r: Run) {
  const target = new V();
  const halo = part(
    r.scene,
    basic(0x66ffda, 2.2),
    0,
    0.17,
    0,
    1,
    1,
    1,
    new T.TorusGeometry(1.54, 0.06, 7, 36),
  );
  halo.rotation.x = -Math.PI / 2;
  halo.visible = false;
  let id = -1,
    step = 0;
  function set(i: number, n = 0) {
    id = i;
    step = n;
    halo.visible = i >= 0;
    if (id < 0) return;
    const [x, z] = jobs[id].stops[step];
    target.set(x, 1, z);
    halo.position.set(x, 0.12, z);
  }
  return {
    set,
    get id() {
      return id;
    },
    get step() {
      return step;
    },
    get loc() {
      return target.clone().add(new V(0, 0.14, 1.65));
    },
    text() {
      const v = target.clone().sub(r.p);
      return (
        "<b>" +
        jobs[id].name +
        "</b><br>" +
        jobs[id].steps[step] +
        "<br><small>" +
        (v.length() < 3
          ? "E · Interact"
          : Math.ceil(v.length()) +
            " m " +
            (Math.abs(v.z) < 1 ? "" : v.z < 0 ? "N" : "S") +
            (Math.abs(v.x) < 1 ? "" : v.x < 0 ? "W" : "E")) +
        " · X cancel</small>"
      );
    },
    tick() {
      if (r.tap("KeyX")) {
        set(-1);
        return -1;
      }
      if (r.tap("KeyE") && !r.car && r.p.distanceToSquared(target) < 9) {
        r.press.delete("KeyE");
        if (step + 1 === jobs[id].steps.length) {
          const done = id;
          set(-1);
          return done;
        }
        set(id, step + 1);
      }
      return -1;
    },
  };
}

// Readable between objectives, including chapters already completed.
export const notes = [
  "Amara sent me four seconds of street noise. At the end I can hear Mum calling me in for tea. She’s in the kitchen, two rooms away. The recording came from a tram that vanished twelve years ago.",
  "Jo recognized the bell. He took the last tram across Foundry Bridge before the line closed. He wants a recording from three different junctions. The coupe has a receiver under the dash.",
  "Three recordings. One time stamp. Rook says two versions of our city are broadcasting on the same frequency. My uncle Jo has the keys to the old tunnel. I brought the sketch from above my desk. We’re going to paint it together.",
  "The little spider on the mural bit me. I woke up with my palm stuck to a locker. Jo’s paint kit came back through the gate without him.",
  "The first lesson was hidden in Echo-Kite’s last transmission. Listen for the high note when a line catches. Three good catches, then a climb. From above, the outages trace the old tram line.",
  "Nira has a battery cart and a queue of people waiting for medicine. The rain has shorted the junction. Get the cart to the north stop before the next surge.",
  "Amara found the same interference in Jo’s old race telemetry. A timed lap gives Rook a clean trace of the whole shoreline. Watch the apex lights. The last corner tightens.",
  "Two shop windows are reflecting a station that isn’t here. Amara thinks someone on the other side is trying to get our attention. Scan the displays before the lights change.",
  "Sol Nex has been keeping a crossing open for stranded commuters. Every train through it takes a block of power from Copper Row. One backup circuit. Which lights go back on first?",
  "The other shore looks like wet paint. I can see the tram driver sketching passengers on the backs of their tickets. He hands me a prism with our house number scratched into it.",
  "Three relays on the high roofs keep repeating the same call. This time I can answer. The prism will hold a connection long enough to repair each one.",
  "Amara brought the recordings. Rook brought the equations. Mum brought a list of every family still waiting at the station. Sol finally took a seat.",
  "The city agreed to one last crossing. Hold the plaza, the station and the harbor in sync. If a gate opens early, the crowd on the other side will walk into open air.",
  "Echo-Kite can hold the near end. I have to take the line over the observatory and give the tram enough current to come home.",
  "The last passenger was a kid with a sketchbook. He drew our apartment from memory. In his drawing, someone had left a lamp on for him.",
];
export function decision(choice: string) {
  return choice === "Transit"
    ? "Jo stepped off the tram into a whole street of candlelight."
    : choice === "Homes"
      ? "The clinic stayed open. Jo spent his first night back driving passengers home."
      : "";
}

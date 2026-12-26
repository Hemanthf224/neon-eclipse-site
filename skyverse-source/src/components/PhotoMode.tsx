export const lens = { fov: 50, focus: 9, blur: 0, exposure: 1 };
export function PhotoMode() {
  return (
    <section className="photo">
      <strong>EXPOSURE LAB　 /　 P RESUME</strong>
      {(Object.keys(lens) as (keyof typeof lens)[]).map((key, i) => (
        <label key={key}>
          {key}
          <input
            type="range"
            min={[24, 1, 0, 0.4][i]}
            max={[100, 100, 1, 2.5][i]}
            step=".01"
            defaultValue={lens[key]}
            onChange={(e) => (lens[key] = Number(e.target.value))}
          />
        </label>
      ))}
      Drag to orbit　 /　 K style　 T weather
    </section>
  );
}

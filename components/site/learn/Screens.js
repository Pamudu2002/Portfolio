import { useState } from "react";

const CHANNELS = [
  { name: "Red", light: "#ff2a2a", slider: "#ff2a2a" },
  { name: "Green", light: "#22e04a", slider: "#22c040" },
  { name: "Blue", light: "#2f6bff", slider: "#2f6bff" },
];
const PRESETS = [
  ["Lime", [212, 255, 63]],
  ["White", [255, 255, 255]],
  ["Purple", [128, 0, 255]],
  ["Ocean", [0, 140, 200]],
  ["Off", [0, 0, 0]],
];

export default function Screens() {
  const [rgb, setRgb] = useState([212, 255, 63]);
  const hex = "#" + rgb.map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase();
  const set = (i, value) => setRgb(rgb.map((v, j) => (i === j ? value : v)));

  return (
    <>
      <div className="pix">
        <div className="sub" aria-hidden="true">
          {CHANNELS.map((c, i) => (
            <span key={c.name} style={{ background: c.light, opacity: 0.08 + (0.92 * rgb[i]) / 255 }} />
          ))}
        </div>
        <div className="swatch" style={{ background: `rgb(${rgb.join(",")})` }}>
          <code>{hex}</code>
        </div>
      </div>
      <div>
        {CHANNELS.map((c, i) => (
          <div className="slide" key={c.name}>
            <label htmlFor={`rgb-${i}`}>{c.name}</label>
            <input id={`rgb-${i}`} type="range" min="0" max="255" value={rgb[i]} style={{ accentColor: c.slider }}
              onChange={(e) => set(i, Number(e.target.value))} />
            <output htmlFor={`rgb-${i}`}>{rgb[i]}</output>
          </div>
        ))}
      </div>
      <div className="ctrl">
        {PRESETS.map(([name, value]) => (
          <button key={name} type="button" className="pill" onClick={() => setRgb(value)}>
            {name}
          </button>
        ))}
      </div>
    </>
  );
}

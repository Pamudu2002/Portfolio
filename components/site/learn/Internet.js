import { useEffect, useRef, useState } from "react";
import { pause, prefersStill } from "../motion";

const NODES = [
  ["You", "Browser"],
  ["DNS", "Address book"],
  ["Server", "Website code"],
  ["Database", "Stored data"],
];
const LINKS = [[0, 1], [0, 2], [2, 3]];

// Each step lights up some boxes and sends labelled messages between them.
const STEPS = [
  { on: [0], title: "1. You press Enter", text: "You type shop.example.com. Your browser knows the name, but it needs the server’s address before it can ask for anything.", legs: [] },
  { on: [0, 1], title: "2. DNS finds the address", text: "DNS works like an address book for the internet. It turns the name into an IP address, a number such as 203.0.113.7.", legs: [[0, 1, "Where is shop.example.com?"], [1, 0, "203.0.113.7"]] },
  { on: [0, 2], title: "3. Your browser asks the server", text: "Your browser opens a secure HTTPS connection to that address and asks for the page you want.", legs: [[0, 2, "GET /shoes"]] },
  { on: [2, 3], title: "4. The server asks the database", text: "The website’s code needs real data, so it sends the database a question: which shoes are in stock?", legs: [[2, 3, "Which shoes are in stock?"]] },
  { on: [3, 2, 0], title: "5. The answer comes back", text: "The database returns the matching rows. The server builds a page from them and sends it to your browser.", legs: [[3, 2, "24 rows"], [2, 0, "HTML page"]] },
  { on: [0], title: "6. Your browser draws the page", text: "Your browser lays out the text, loads the images and runs the scripts. All of this usually takes well under a second.", legs: [] },
];

// Box centres: a row on wide screens, a column on narrow ones.
const place = (w, h) =>
  w < 560
    ? [[w * 0.3, h * 0.13], [w * 0.7, h * 0.37], [w * 0.3, h * 0.62], [w * 0.3, h * 0.87]]
    : [[w * 0.14, h * 0.7], [w * 0.38, h * 0.24], [w * 0.6, h * 0.7], [w * 0.86, h * 0.7]];

const easeInOut = (k) => (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2);

export default function Internet() {
  const [step, setStep] = useState(0);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const fig = useRef(null);
  const packet = useRef(null);
  const packetText = useRef(null);
  const packetBack = useRef(null);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setSize({ w: entry.contentRect.width, h: entry.contentRect.height })
    );
    observer.observe(fig.current);
    return () => observer.disconnect();
  }, []);

  // Moves the message label along each line in turn.
  useEffect(() => {
    const g = packet.current;
    g.setAttribute("opacity", 0);
    if (!size.w) return;
    const spots = place(size.w, size.h);
    let live = true;
    let frame = 0;
    (async () => {
      for (const [from, to, label] of STEPS[step].legs) {
        if (!live) return;
        packetText.current.textContent = label;
        const width = packetText.current.getComputedTextLength() + 28;
        packetBack.current.setAttribute("width", width);
        packetBack.current.setAttribute("x", -width / 2);
        g.setAttribute("opacity", 1);
        const start = performance.now();
        const duration = prefersStill() ? 0 : 1100;
        await new Promise((done) => {
          const tick = (now) => {
            if (!live) return done();
            const k = duration ? Math.min(1, (now - start) / duration) : 1;
            const e = 0.22 + 0.56 * easeInOut(k); // stop short of the boxes
            const x = spots[from][0] + (spots[to][0] - spots[from][0]) * e;
            const y = spots[from][1] + (spots[to][1] - spots[from][1]) * e;
            g.setAttribute("transform", `translate(${x} ${y})`);
            if (k < 1) frame = requestAnimationFrame(tick);
            else done();
          };
          frame = requestAnimationFrame(tick);
        });
        await pause(500);
      }
    })();
    return () => {
      live = false;
      cancelAnimationFrame(frame);
    };
  }, [step, size.w, size.h]);

  const current = STEPS[step];
  const spots = place(size.w, size.h);
  const boxWidth = size.w < 560 ? 124 : 132;
  const busy = new Set(current.legs.map(([a, b]) => [a, b].sort().join()));
  const last = step === STEPS.length - 1;

  return (
    <>
      <div className="step" aria-live="polite">
        <b>{current.title}</b>
        <p className="soft">{current.text}</p>
      </div>
      <div className="fig" ref={fig}>
        <svg aria-hidden="true">
          {size.w > 0 && (
            <>
              {LINKS.map(([a, b]) => {
                const used = busy.has([a, b].sort().join());
                return (
                  <line key={`${a}${b}`} x1={spots[a][0]} y1={spots[a][1]} x2={spots[b][0]} y2={spots[b][1]}
                    stroke={used ? "var(--ink)" : "var(--line)"} strokeWidth={used ? 3 : 2}
                    strokeDasharray={used ? "0" : "6 6"} strokeLinecap="round" />
                );
              })}
              {NODES.map(([name, sub], i) => {
                const on = current.on.includes(i);
                const [x, y] = spots[i];
                return (
                  <g key={name}>
                    <rect x={x - boxWidth / 2} y={y - 31} width={boxWidth} height="62" rx="31"
                      fill={on ? "var(--a)" : "var(--bg)"} stroke={on ? "var(--a)" : "var(--line)"} strokeWidth="1.5" />
                    <text x={x} y={y - 3} textAnchor="middle" fontSize="17" fontWeight="600" fill={on ? "#0b0b0c" : "var(--ink)"}>{name}</text>
                    <text x={x} y={y + 16} textAnchor="middle" fontSize="13" fill={on ? "#33352a" : "var(--soft)"}>{sub}</text>
                  </g>
                );
              })}
            </>
          )}
          <g ref={packet} opacity="0">
            <rect ref={packetBack} y="-16" height="32" rx="16" fill="var(--ink)" />
            <text ref={packetText} y="5" fontSize="14" fontWeight="600" fill="var(--bg)" textAnchor="middle" />
          </g>
        </svg>
      </div>
      <div className="ctrl">
        <button type="button" className="pill" disabled={step === 0} onClick={() => setStep(step - 1)}>
          Back
        </button>
        <button type="button" className="pill go" onClick={() => setStep(last ? 0 : step + 1)}>
          {last ? "Start again" : "Next step"}
        </button>
        <span className="count mono soft">
          {step + 1} / {STEPS.length}
        </span>
      </div>
    </>
  );
}

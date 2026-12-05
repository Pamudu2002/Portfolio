import { useRef, useState } from "react";
import { Reveal } from "../motion";
import Internet from "./Internet";
import Passwords from "./Passwords";
import Chatbot from "./Chatbot";
import Screens from "./Screens";

const TOPICS = [
  {
    name: "The internet", hint: "What happens when you open a website",
    title: "What happens when you open a website?", Demo: Internet,
  },
  {
    name: "Passwords", hint: "How sites keep them safe",
    title: "How do websites keep your password safe?", Demo: Passwords,
    intro: "A good site never stores your password. It stores a fingerprint of it, called a hash. When you log in, it hashes what you type and compares the fingerprints. Change one letter and the whole fingerprint changes.",
  },
  {
    name: "AI chatbots", hint: "How they write, one piece at a time",
    title: "How does an AI chatbot write?", Demo: Chatbot,
    intro: "It doesn’t plan a whole answer. It looks at the words so far and scores every possible next piece, then picks one, again and again. To keep this demo small, each step adds a word or a short phrase. Pick one yourself, or let it choose by chance.",
  },
  {
    name: "Screens", hint: "How three lights make every colour",
    title: "How does a screen make millions of colours?", Demo: Screens,
    intro: "Every pixel is three tiny lights: red, green and blue. Each one has 256 brightness levels, so a pixel can show 256 × 256 × 256 = 16.7 million colours. Up close you see the three lights. From a distance your eye blends them.",
  },
];

export default function Learn() {
  const [open, setOpen] = useState(0);
  const tabs = useRef([]);

  const keys = (event, i) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (i + step + TOPICS.length) % TOPICS.length;
    setOpen(next);
    tabs.current[next].focus();
  };

  return (
    <section className="band learn" id="learn">
      <div className="head">
        <div>
          <p className="mono label">
            <i />
            Learn
          </p>
          <Reveal as="h2">How things work</Reveal>
        </div>
        <Reveal as="p" className="intro soft">
          Four small, hands-on explainers about the tech you use every day. Press, type and slide things to see what happens.
        </Reveal>
      </div>
      <div className="lab">
        <div className="topics" role="tablist" aria-label="Explainers" aria-orientation="vertical">
          {TOPICS.map((topic, i) => (
            <button key={topic.name} ref={(el) => (tabs.current[i] = el)} type="button" role="tab" id={`topic-${i}`}
              aria-controls={`demo-${i}`} aria-selected={open === i} tabIndex={open === i ? 0 : -1}
              onClick={() => setOpen(i)} onKeyDown={(e) => keys(e, i)}>
              <span className="mono soft">{String(i + 1).padStart(2, "0")}</span>
              <b>{topic.name}</b>
              <small className="soft">{topic.hint}</small>
            </button>
          ))}
        </div>
        {TOPICS.map(({ title, intro, Demo }, i) => (
          <div key={title} className="demo" role="tabpanel" id={`demo-${i}`} aria-labelledby={`topic-${i}`} hidden={open !== i}>
            <h3>{title}</h3>
            {intro && <p className="soft">{intro}</p>}
            <Demo />
          </div>
        ))}
      </div>
    </section>
  );
}

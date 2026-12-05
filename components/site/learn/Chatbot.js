import { useState } from "react";
import { pause } from "../motion";

const START = "The best thing about Sri Lanka is the";

// Hand-made scores for what might come next. A real model scores tens of
// thousands of word pieces at every step.
const NEXT = {
  "": [["beaches", 34], ["food", 27], ["tea", 18], ["people", 13], ["weather", 8]],
  beaches: [["on the south coast", 45], ["at sunrise", 32], ["in Mirissa", 23]],
  food: [["from a roadside stall", 42], ["on a banana leaf", 35], ["at home", 23]],
  tea: [["from the hill country", 52], ["with a little sugar", 28], ["at four o’clock", 20]],
  people: [["who smile at strangers", 46], ["and their kindness", 34], ["on a busy train", 20]],
  weather: [["all year round", 52], ["after the rain", 30], ["in the hills", 18]],
};

export default function Chatbot() {
  const [words, setWords] = useState([]);
  const [picking, setPicking] = useState(null);

  const options = words.length === 0 ? NEXT[""] : words.length === 1 ? NEXT[words[0]] : [];

  const choose = async (word) => {
    if (picking) return;
    setPicking(word);
    await pause(350);
    setWords((current) => [...current, word]);
    setPicking(null);
  };

  // Picks by chance, weighted by each option's score.
  const pickForMe = () => {
    let roll = Math.random() * 100;
    const hit = options.find(([, score]) => (roll -= score) < 0) || options[0];
    choose(hit[0]);
  };

  return (
    <>
      <p className="sent" aria-live="polite">
        {START}
        {words.map((word) => (
          <span key={word}>
            {" "}
            <em>{word}</em>
          </span>
        ))}
        {words.length === 2 && "."}
      </p>
      <div className="opts">
        {options.length ? (
          options.map(([word, score]) => (
            <button key={`${words.length}-${word}`} type="button" className={`opt${picking === word ? " pick" : ""}`} onClick={() => choose(word)}>
              <i style={{ width: `${score}%` }} />
              <span>{word}</span>
              <span className="mono">{score}%</span>
            </button>
          ))
        ) : (
          <p className="soft">Done. The model stops when “end of answer” scores highest. Start again and pick differently.</p>
        )}
      </div>
      <div className="ctrl">
        <button type="button" className="pill go" onClick={pickForMe} disabled={!options.length}>
          Pick for me
        </button>
        <button type="button" className="pill" onClick={() => setWords([])}>
          Start again
        </button>
      </div>
    </>
  );
}

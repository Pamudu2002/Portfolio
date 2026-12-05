import { useEffect, useState } from "react";

const COMMON = ["password", "123456", "12345678", "123456789", "qwerty", "111111", "sunshine", "iloveyou", "admin", "welcome", "abc123", "letmein", "monkey", "dragon", "football", "princess"];

const sha256 = async (text) => {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
};

const randomSalt = () =>
  [...crypto.getRandomValues(new Uint8Array(6))].map((b) => b.toString(16).padStart(2, "0")).join("");

const duration = (seconds) => {
  if (seconds < 1) return "Instantly";
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
  if (seconds < 3.15e7) return `${Math.round(seconds / 86400)} days`;
  if (seconds < 3.15e13) return `${Math.round(seconds / 3.15e7).toLocaleString("en")} years`;
  return "Millions of years";
};

// Rough brute-force estimate: every possible combination of the kinds of
// characters used, at 10 billion guesses a second, found halfway on average.
const guessTime = (password) => {
  const pool =
    (/[a-z]/.test(password) ? 26 : 0) +
    (/[A-Z]/.test(password) ? 26 : 0) +
    (/\d/.test(password) ? 10 : 0) +
    (/[^a-zA-Z0-9]/.test(password) ? 33 : 0);
  return duration(pool ** password.length / 2 / 1e10);
};

export default function Passwords() {
  const [password, setPassword] = useState("sunshine123");
  const [salt, setSalt] = useState("");
  const [hash, setHash] = useState("");

  useEffect(() => {
    if (!globalThis.crypto?.subtle) return setHash(null);
    let live = true;
    sha256(salt + password).then((value) => live && setHash(value));
    return () => {
      live = false;
    };
  }, [password, salt]);

  const lower = password.toLowerCase();
  const common = COMMON.includes(lower) || COMMON.includes(lower.replace(/\d+$/, ""));

  return (
    <>
      <label className="field">
        Try a password
        <input value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="off" spellCheck="false" autoCapitalize="off" />
      </label>
      <label className="check">
        <input type="checkbox" checked={Boolean(salt)} onChange={(e) => setSalt(e.target.checked ? randomSalt() : "")} />
        Add salt: random letters mixed in, so two people with the same password get different fingerprints
      </label>
      <div>
        <p className="mono soft" style={{ marginBottom: 8 }}>What the site stores (SHA-256)</p>
        <div className="hash" aria-live="polite">
          {hash === null ? (
            "Your browser blocked the hashing tool on this page."
          ) : salt ? (
            <>
              <span className="s">{salt}</span> + your password → {hash}
            </>
          ) : (
            hash
          )}
        </div>
      </div>
      <div className="duo">
        <div>
          <b>{!password ? "–" : common ? "Instantly" : guessTime(password)}</b>
          <span>a rough time to guess it, at 10 billion guesses a second</span>
        </div>
        <div>
          <b>{password.length} characters</b>
          <span>
            {common
              ? "It starts with a common word, so it’s near the top of every guessing list."
              : password.length < 12
              ? "Longer is stronger. Try 3 or 4 random words together."
              : "Good length. Random words beat clever swaps like @ for a."}
          </span>
        </div>
      </div>
    </>
  );
}

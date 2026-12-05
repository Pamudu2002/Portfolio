import { useEffect, useRef, useState } from "react";

export const prefersStill = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const pause = (ms) => new Promise((done) => setTimeout(done, prefersStill() ? 0 : ms));

// Calls `onEnter` once, the first time the element scrolls into view.
export function useInView(onEnter) {
  const ref = useRef(null);
  const latest = useRef(onEnter);
  latest.current = onEnter;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) return latest.current();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        latest.current();
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

// Slides its content up into place when it scrolls into view.
export function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const [shown, setShown] = useState(false);
  const ref = useInView(() => setShown(true));
  return (
    <Tag ref={ref} className={`rv ${shown ? "in" : ""} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

// Counts up from zero the first time it is seen.
export function Counter({ to, suffix = "+" }) {
  const [value, setValue] = useState(to);
  const ref = useInView(() => {
    if (prefersStill()) return;
    const start = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - start) / 1200);
      setValue(Math.round(to * (1 - (1 - k) ** 3)));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  return (
    <b ref={ref}>
      {value}
      {value === to ? suffix : ""}
    </b>
  );
}

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { prefersStill } from "./motion";

// A small preview image that follows the mouse over any element inside `area`
// with a data-peek attribute (its value is the image URL). Hidden on touch
// screens, with reduced motion, and over rows that are already open.
export default function Peek({ area }) {
  const box = useRef(null);
  const [src, setSrc] = useState(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = area.current;
    if (!el || prefersStill() || !window.matchMedia("(pointer: fine)").matches) return;
    let x = 0, y = 0, targetX = 0, targetY = 0, frame = 0, visible = false;

    const glide = () => {
      x += (targetX - x) * 0.16;
      y += (targetY - y) * 0.16;
      box.current.style.transform = `translate(${x - 150}px, ${y - 94}px) rotate(${(targetX - x) * 0.03}deg)`;
      frame = visible ? requestAnimationFrame(glide) : 0;
    };
    const hide = () => {
      visible = false;
      setOn(false);
    };
    const move = (event) => {
      const hit = event.target.closest("[data-peek]");
      targetX = Math.min(event.clientX + 170, window.innerWidth - 160);
      targetY = event.clientY;
      if (!hit || hit.closest("details[open]")) return visible && hide();
      setSrc(hit.dataset.peek);
      if (!visible) {
        x = targetX;
        y = targetY;
        visible = true;
        setOn(true);
      }
      if (!frame) frame = requestAnimationFrame(glide);
    };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", hide);
    el.addEventListener("toggle", hide, true);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", hide);
      el.removeEventListener("toggle", hide, true);
      cancelAnimationFrame(frame);
    };
  }, [area]);

  return (
    <div ref={box} className={`peek${on ? " on" : ""}`} aria-hidden="true">
      {src && <Image src={src} alt="" fill sizes="300px" />}
    </div>
  );
}

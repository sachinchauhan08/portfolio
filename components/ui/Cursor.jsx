"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const cursorRef = useRef(null);
  const mouse     = useRef({ x: 0, y: 0 });
  const pos       = useRef({ x: 0, y: 0 });
  const rafRef    = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) {
      if (cursorRef.current) cursorRef.current.style.display = "none";
      return;
    }

    const tick = () => {
      const dx = mouse.current.x - pos.current.x;
      const dy = mouse.current.y - pos.current.y;

      if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) {
        pos.current.x = mouse.current.x;
        pos.current.y = mouse.current.y;
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
        }
        rafRef.current = null;
        return;
      }

      pos.current.x += dx * 0.16;
      pos.current.y += dy * 0.16;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-3 h-3 rounded-full pointer-events-none z-9999 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      style={{
        background: "var(--accent)",
        boxShadow: "0 0 12px var(--accent)",
      }}
    />
  );
}

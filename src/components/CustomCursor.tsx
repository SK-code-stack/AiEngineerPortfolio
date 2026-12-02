"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [hovering, setHovering] = useState(false);

  // Smooth outer ring position via rAF lerp
  const mousePos = useRef({ x: -100, y: -100 });
  const outerPos = useRef({ x: -100, y: -100 });
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    // Don't show on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      outerPos.current.x = lerp(outerPos.current.x, mousePos.current.x, 0.12);
      outerPos.current.y = lerp(outerPos.current.y, mousePos.current.y, 0.12);

      if (outerRef.current) {
        outerRef.current.style.transform = `translate(${outerPos.current.x - 20}px, ${outerPos.current.y - 20}px)`;
      }
      if (innerRef.current) {
        innerRef.current.style.transform = `translate(${mousePos.current.x - 4}px, ${mousePos.current.y - 4}px)`;
      }

      rafId.current = requestAnimationFrame(animate);
    };

    const onMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);
    };

    const onEnter = () => setVisible(true);
    const onLeave = () => setVisible(false);
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    const onPointerOver = (e: MouseEvent) => {
      const target = e.target as Element;
      const interactive = target.closest("a, button, [role='button'], input, textarea, select, label");
      setHovering(!!interactive);
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    document.addEventListener("mouseover", onPointerOver);

    rafId.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseover", onPointerOver);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {/* Outer lagging ring */}
      <div
        ref={outerRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] will-change-transform w-10 h-10 flex items-center justify-center"
        style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      >
        <div
          style={{
            width: hovering ? "48px" : "40px",
            height: hovering ? "48px" : "40px",
            flexShrink: 0,
            borderRadius: "50%",
            border: `1.5px solid rgba(46, 230, 214, ${hovering ? 0.9 : 0.55})`,
            boxShadow: hovering
              ? "0 0 18px rgba(46,230,214,0.45), 0 0 40px rgba(46,230,214,0.15)"
              : "0 0 10px rgba(46,230,214,0.2)",
            transform: clicking ? "scale(0.8)" : "scale(1)",
            transition: "width 0.25s ease, height 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease, transform 0.15s ease",
          }}
        />
      </div>

      {/* Inner dot — snaps instantly */}
      <div
        ref={innerRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] will-change-transform w-2 h-2 flex items-center justify-center"
        style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      >
        <div
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: "rgba(46, 230, 214, 0.95)",
            boxShadow: "0 0 8px rgba(46,230,214,0.8), 0 0 20px rgba(46,230,214,0.4)",
            transform: clicking ? "scale(1.5)" : hovering ? "scale(0.5)" : "scale(1)",
            transition: "transform 0.15s ease",
          }}
        />
      </div>
    </>
  );
}

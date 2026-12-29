"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/*
  Fades content in when it scrolls into view.

  IntersectionObserver is the browser's built-in way to ask
  "is this element on screen yet?". When the answer is yes, we add
  the reveal-visible class once and stop watching.

  If the visitor prefers reduced motion, the CSS in globals.css
  shows everything immediately with no animation.
*/
export default function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  /* Extra classes for layout, e.g. grid column spans. */
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className} ${isVisible ? "reveal-visible" : ""}`}>
      {children}
    </div>
  );
}

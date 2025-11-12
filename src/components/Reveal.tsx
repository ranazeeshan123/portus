import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Direction = "up" | "down" | "left" | "right" | "zoom";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number; // ms
  duration?: number; // ms
  distance?: number; // px
  direction?: Direction;
  as?: keyof JSX.IntrinsicElements;
};

export default function Reveal({
  children,
  className,
  delay = 0,
  duration = 700,
  distance = 16,
  direction = "up",
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const revealOnce = () => {
      node.setAttribute("data-reveal", "in");
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              revealOnce();
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
      );
      observer.observe(node);
      return () => observer.disconnect();
    } else {
      // Fallback: reveal immediately
      revealOnce();
    }
  }, []);

  const style: React.CSSProperties = {
    // CSS custom properties consumed by index.css reveal utilities
    // @ts-expect-error - CSS variables are allowed
    "--reveal-delay": `${delay}ms`,
    // @ts-expect-error - CSS variables are allowed
    "--reveal-duration": `${duration}ms`,
    // @ts-expect-error - CSS variables are allowed
    "--reveal-distance": `${distance}px`,
  };

  return (
    <Tag
      ref={ref as any}
      className={cn("reveal", className)}
      data-reveal-direction={direction}
      style={style}
    >
      {children}
    </Tag>
  );
}


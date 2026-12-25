"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  as?: "div" | "p" | "h1" | "h2";
  variant?: "up" | "photo";
  className?: string;
}

/** Fades its content in the first time it scrolls into view. */
export function Reveal({ children, as: Tag = "div", variant = "up", className = "" }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsVisible(true);
        observer.disconnect();
      },
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const classes = [className, `reveal-${variant}`, isVisible && "visible"];
  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      className={classes.filter(Boolean).join(" ")}
    >
      {children}
    </Tag>
  );
}

"use client";

import { useEffect, useState, type CSSProperties } from "react";

const INITIAL_COUNT = 15;
const SPAWN_INTERVAL_MS = 1200;
const COLORS = [
  "rgba(214,183,170,0.55)",
  "rgba(229,200,188,0.5)",
  "rgba(198,169,109,0.35)",
  "rgba(240,220,210,0.5)",
  "rgba(226,165,155,0.6)", // tulip pink
];

interface Petal {
  id: string;
  style: CSSProperties;
}

function createPetal(): Petal {
  const size = Math.random() * 8 + 5;
  return {
    id: Math.random().toString(36),
    style: {
      left: `${Math.random() * 100}%`,
      width: size,
      height: size,
      background: COLORS[Math.floor(Math.random() * COLORS.length)],
      borderRadius: Math.random() > 0.5 ? "50% 0 50% 0" : "0 50% 0 50%",
      animationDuration: `${Math.random() * 8 + 10}s`,
      animationDelay: `${Math.random() * 6}s`,
    },
  };
}

export function Petals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  // Petals are random, so they are created in the browser only.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const first = setTimeout(
      () => setPetals(Array.from({ length: INITIAL_COUNT }, createPetal)),
      0,
    );
    const spawner = setInterval(() => {
      // Hidden tabs pause animations, so petals would pile up without being removed.
      if (!document.hidden) setPetals((current) => [...current, createPetal()]);
    }, SPAWN_INTERVAL_MS);
    return () => {
      clearTimeout(first);
      clearInterval(spawner);
    };
  }, []);

  const removePetal = (id: string) =>
    setPetals((current) => current.filter((petal) => petal.id !== id));

  return (
    <div className="petals-container" aria-hidden="true">
      {petals.map(({ id, style }) => (
        <div key={id} className="petal" style={style} onAnimationEnd={() => removePetal(id)} />
      ))}
    </div>
  );
}

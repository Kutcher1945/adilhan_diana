"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { wedding } from "@/config/wedding";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";

const PARALLAX_SPEED = 0.18;

export function HeroPhoto() {
  const { t } = useLanguage();
  const imageRef = useRef<HTMLImageElement>(null);

  // Parallax, on wider screens only.
  useEffect(() => {
    if (!window.matchMedia("(min-width: 768px)").matches) return;
    const handleScroll = () => {
      if (!imageRef.current || window.scrollY >= window.innerHeight) return;
      imageRef.current.style.transform = `translateY(${window.scrollY * PARALLAX_SPEED}px)`;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Reveal variant="photo" className="hero-photo">
      <Image
        ref={imageRef}
        {...wedding.heroImage}
        alt={`${t.groom} & ${t.bride}`}
        sizes="(max-width: 640px) 100vw, 540px"
        loading="eager"
        fetchPriority="high"
      />
    </Reveal>
  );
}

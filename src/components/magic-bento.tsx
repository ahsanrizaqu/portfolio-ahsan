"use client";

import type { CSSProperties, MouseEvent as ReactMouseEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import "./magic-bento.css";

type SkillGroup = {
  category: string;
  items: string[];
};

type MagicBentoProps = {
  skills: SkillGroup[];
  glowColor?: string;
  particleCount?: number;
  enableStars?: boolean;
  enableTilt?: boolean;
  enableSpotlight?: boolean;
  enableMagnetism?: boolean;
  clickEffect?: boolean;
};

const MOBILE_BREAKPOINT = 768;

export function MagicBento({
  skills,
  glowColor = "52, 211, 153",
  particleCount = 8,
  enableStars = true,
  enableTilt = true,
  enableSpotlight = true,
  enableMagnetism = false,
  clickEffect = true,
}: MagicBentoProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [animationsDisabled, setAnimationsDisabled] = useState(true);

  useEffect(() => {
    const media = window.matchMedia(
      `(max-width: ${MOBILE_BREAKPOINT}px), (prefers-reduced-motion: reduce)`,
    );

    const update = () => setAnimationsDisabled(media.matches);
    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const grid = gridRef.current;
    const spotlight = spotlightRef.current;

    if (!grid || !spotlight || animationsDisabled || !enableSpotlight) {
      return;
    }

    const moveSpotlight = (event: MouseEvent) => {
      const rect = grid.getBoundingClientRect();
      gsap.to(spotlight, {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        opacity: 1,
        duration: 0.18,
        ease: "power2.out",
      });
    };

    const hideSpotlight = () => {
      gsap.to(spotlight, { opacity: 0, duration: 0.25 });
    };

    grid.addEventListener("mousemove", moveSpotlight);
    grid.addEventListener("mouseleave", hideSpotlight);

    return () => {
      grid.removeEventListener("mousemove", moveSpotlight);
      grid.removeEventListener("mouseleave", hideSpotlight);
    };
  }, [animationsDisabled, enableSpotlight]);

  const createParticles = (card: HTMLElement) => {
    if (animationsDisabled || !enableStars) return;

    const rect = card.getBoundingClientRect();

    for (let index = 0; index < particleCount; index += 1) {
      const particle = document.createElement("span");
      particle.className = "magic-particle";
      particle.style.left = `${Math.random() * rect.width}px`;
      particle.style.top = `${Math.random() * rect.height}px`;
      particle.style.background = `rgb(${glowColor})`;
      particle.style.boxShadow = `0 0 10px rgba(${glowColor}, 0.75)`;
      card.appendChild(particle);

      gsap.fromTo(
        particle,
        { opacity: 0, scale: 0 },
        {
          opacity: 0.85,
          scale: 1,
          duration: 0.28,
          delay: index * 0.035,
          ease: "back.out(1.8)",
        },
      );

      gsap.to(particle, {
        x: (Math.random() - 0.5) * 70,
        y: (Math.random() - 0.5) * 70,
        opacity: 0.15,
        duration: 1.4 + Math.random(),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }
  };

  const clearParticles = (card: HTMLElement) => {
    card.querySelectorAll<HTMLElement>(".magic-particle").forEach((particle) => {
      gsap.killTweensOf(particle);
      gsap.to(particle, {
        opacity: 0,
        scale: 0,
        duration: 0.2,
        onComplete: () => particle.remove(),
      });
    });
  };

  const handleMove = (event: ReactMouseEvent<HTMLElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const relativeX = (x / rect.width) * 100;
    const relativeY = (y / rect.height) * 100;

    card.style.setProperty("--glow-x", `${relativeX}%`);
    card.style.setProperty("--glow-y", `${relativeY}%`);

    if (animationsDisabled) return;

    if (enableTilt) {
      gsap.to(card, {
        rotateX: ((y - rect.height / 2) / (rect.height / 2)) * -5,
        rotateY: ((x - rect.width / 2) / (rect.width / 2)) * 5,
        transformPerspective: 900,
        duration: 0.18,
        ease: "power2.out",
      });
    }

    if (enableMagnetism) {
      gsap.to(card, {
        x: (x - rect.width / 2) * 0.025,
        y: (y - rect.height / 2) * 0.025,
        duration: 0.22,
        ease: "power2.out",
      });
    }
  };

  const handleLeave = (event: ReactMouseEvent<HTMLElement>) => {
    const card = event.currentTarget;
    clearParticles(card);

    if (!animationsDisabled) {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        x: 0,
        y: 0,
        duration: 0.3,
        ease: "power2.out",
      });
    }
  };

  const handleClick = (event: ReactMouseEvent<HTMLElement>) => {
    if (animationsDisabled || !clickEffect) return;

    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const ripple = document.createElement("span");
    const size = Math.max(rect.width, rect.height) * 1.6;

    ripple.className = "magic-ripple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
    ripple.style.background = `radial-gradient(circle, rgba(${glowColor}, .32), transparent 68%)`;
    card.appendChild(ripple);

    gsap.fromTo(
      ripple,
      { opacity: 1, scale: 0 },
      {
        opacity: 0,
        scale: 1,
        duration: 0.75,
        ease: "power2.out",
        onComplete: () => ripple.remove(),
      },
    );
  };

  return (
    <div
      ref={gridRef}
      className="magic-bento-grid"
      style={{ "--magic-glow": glowColor } as CSSProperties}
    >
      {enableSpotlight && (
        <div ref={spotlightRef} className="magic-bento-spotlight" aria-hidden="true" />
      )}

      {skills.map((skill, index) => (
        <article
          key={skill.category}
          className="magic-bento-card"
          onMouseEnter={(event) => createParticles(event.currentTarget)}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          onClick={handleClick}
        >
          <div className="magic-bento-card__topline">
            <span>0{index + 1}</span>
            <span>SKILL SET</span>
          </div>

          <div>
            <h3>{skill.category}</h3>
            <div className="magic-bento-tags">
              {skill.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

"use client";

import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function ScrollAnimations() {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const heroItems = gsap.utils.toArray<HTMLElement>("[data-hero]");

      gsap.fromTo(
        heroItems,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "opacity,transform",
        },
      );

      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (elements) => {
          gsap.fromTo(
            elements,
            { opacity: 0, y: 32 },
            {
              opacity: 1,
              y: 0,
              duration: 0.72,
              stagger: 0.09,
              ease: "power3.out",
              clearProps: "opacity,transform",
            },
          );
        },
      });
    });

    return () => context.revert();
  }, []);

  return null;
}

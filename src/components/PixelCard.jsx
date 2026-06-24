"use client";

import { useCallback, useEffect, useRef } from "react";
import "./PixelCard.css";

class Pixel {
  constructor(canvas, context, x, y, color, speed, delay) {
    this.width = canvas.width;
    this.height = canvas.height;
    this.ctx = context;
    this.x = x;
    this.y = y;
    this.color = color;
    this.speed = this.getRandomValue(0.1, 0.9) * speed;
    this.size = 0;
    this.sizeStep = Math.random() * 0.4;
    this.minSize = 0.5;
    this.maxSizeInteger = 2;
    this.maxSize = this.getRandomValue(
      this.minSize,
      this.maxSizeInteger,
    );
    this.delay = delay;
    this.counter = 0;
    this.counterStep =
      Math.random() * 4 + (this.width + this.height) * 0.01;
    this.isIdle = false;
    this.isReverse = false;
    this.isShimmer = false;
  }

  getRandomValue(min, max) {
    return Math.random() * (max - min) + min;
  }

  draw() {
    const centerOffset =
      this.maxSizeInteger * 0.5 - this.size * 0.5;

    this.ctx.fillStyle = this.color;
    this.ctx.fillRect(
      this.x + centerOffset,
      this.y + centerOffset,
      this.size,
      this.size,
    );
  }

  appear() {
    this.isIdle = false;

    if (this.counter <= this.delay) {
      this.counter += this.counterStep;
      return;
    }

    if (this.size >= this.maxSize) {
      this.isShimmer = true;
    }

    if (this.isShimmer) {
      this.shimmer();
    } else {
      this.size += this.sizeStep;
    }

    this.draw();
  }

  disappear() {
    this.isShimmer = false;
    this.counter = 0;

    if (this.size <= 0) {
      this.size = 0;
      this.isIdle = true;
      return;
    }

    this.size -= 0.1;
    this.draw();
  }

  shimmer() {
    if (this.size >= this.maxSize) {
      this.isReverse = true;
    } else if (this.size <= this.minSize) {
      this.isReverse = false;
    }

    if (this.isReverse) {
      this.size -= this.speed;
    } else {
      this.size += this.speed;
    }
  }
}

function getEffectiveSpeed(value, reducedMotion) {
  const min = 0;
  const max = 100;
  const throttle = 0.001;
  const parsed = Number.parseInt(value, 10);

  if (parsed <= min || reducedMotion) {
    return min;
  }

  if (parsed >= max) {
    return max * throttle;
  }

  return parsed * throttle;
}

const VARIANTS = {
  default: {
    gap: 5,
    speed: 35,
    colors: "#f8fafc,#f1f5f9,#cbd5e1",
    noFocus: false,
  },
  blue: {
    gap: 10,
    speed: 25,
    colors: "#e0f2fe,#7dd3fc,#0ea5e9",
    noFocus: false,
  },
  yellow: {
    gap: 3,
    speed: 20,
    colors: "#fef08a,#fde047,#eab308",
    noFocus: false,
  },
  pink: {
    gap: 6,
    speed: 80,
    colors: "#fecdd3,#fda4af,#e11d48",
    noFocus: true,
  },
};

export default function PixelCard({
  variant = "default",
  gap,
  speed,
  colors,
  noFocus,
  className = "",
  style = {},
  children,
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const pixelsRef = useRef([]);
  const animationRef = useRef(null);
  const timePreviousRef = useRef(0);
  const reducedMotionRef = useRef(false);

  const variantConfig = VARIANTS[variant] ?? VARIANTS.default;

  const finalGap = gap ?? variantConfig.gap;
  const finalSpeed = speed ?? variantConfig.speed;
  const finalColors = colors ?? variantConfig.colors;
  const finalNoFocus = noFocus ?? variantConfig.noFocus;

  const initPixels = useCallback(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;

    if (!container || !canvas) {
      return;
    }

    const rect = container.getBoundingClientRect();
    const width = Math.floor(rect.width);
    const height = Math.floor(rect.height);

    if (width <= 0 || height <= 0) {
      return;
    }

    canvas.width = width;
    canvas.height = height;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const context = canvas.getContext("2d");

    if (!context) {
      return;
    }

    const colorList = finalColors
      .split(",")
      .map((color) => color.trim())
      .filter(Boolean);

    const pixelGap = Math.max(
      1,
      Number.parseInt(finalGap, 10) || 1,
    );

    const pixels = [];

    for (let x = 0; x < width; x += pixelGap) {
      for (let y = 0; y < height; y += pixelGap) {
        const color =
          colorList[
            Math.floor(Math.random() * colorList.length)
          ] ?? "#f8fafc";

        const deltaX = x - width / 2;
        const deltaY = y - height / 2;
        const distance = Math.sqrt(
          deltaX * deltaX + deltaY * deltaY,
        );

        const delay = reducedMotionRef.current
          ? 0
          : distance;

        pixels.push(
          new Pixel(
            canvas,
            context,
            x,
            y,
            color,
            getEffectiveSpeed(
              finalSpeed,
              reducedMotionRef.current,
            ),
            delay,
          ),
        );
      }
    }

    pixelsRef.current = pixels;
  }, [finalColors, finalGap, finalSpeed]);

  const drawReducedMotionState = (animationName) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) {
      return;
    }

    context.clearRect(0, 0, canvas.width, canvas.height);

    if (animationName === "appear") {
      pixelsRef.current.forEach((pixel) => {
        pixel.size = pixel.maxSize;
        pixel.isIdle = true;
        pixel.draw();
      });
    } else {
      pixelsRef.current.forEach((pixel) => {
        pixel.size = 0;
        pixel.isIdle = true;
      });
    }
  };

  const handleAnimation = (animationName) => {
    if (animationRef.current !== null) {
      cancelAnimationFrame(animationRef.current);
    }

    if (reducedMotionRef.current) {
      drawReducedMotionState(animationName);
      return;
    }

    timePreviousRef.current = 0;

    const animate = (timeNow) => {
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d");

      if (!canvas || !context) {
        animationRef.current = null;
        return;
      }

      if (timePreviousRef.current === 0) {
        timePreviousRef.current = timeNow;
      }

      const timePassed =
        timeNow - timePreviousRef.current;
      const timeInterval = 1000 / 60;

      if (timePassed >= timeInterval) {
        timePreviousRef.current =
          timeNow - (timePassed % timeInterval);

        context.clearRect(
          0,
          0,
          canvas.width,
          canvas.height,
        );

        let allIdle = true;

        for (
          let index = 0;
          index < pixelsRef.current.length;
          index += 1
        ) {
          const pixel = pixelsRef.current[index];

          if (animationName === "appear") {
            pixel.appear();
          } else {
            pixel.disappear();
          }

          if (!pixel.isIdle) {
            allIdle = false;
          }
        }

        if (allIdle) {
          animationRef.current = null;
          return;
        }
      }

      animationRef.current =
        requestAnimationFrame(animate);
    };

    animationRef.current =
      requestAnimationFrame(animate);
  };

  const handleMouseEnter = () => {
    handleAnimation("appear");
  };

  const handleMouseLeave = () => {
    handleAnimation("disappear");
  };

  const handleFocus = (event) => {
    if (
      event.relatedTarget &&
      event.currentTarget.contains(event.relatedTarget)
    ) {
      return;
    }

    handleAnimation("appear");
  };

  const handleBlur = (event) => {
    if (
      event.relatedTarget &&
      event.currentTarget.contains(event.relatedTarget)
    ) {
      return;
    }

    handleAnimation("disappear");
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    reducedMotionRef.current = mediaQuery.matches;
    initPixels();

    const handleReducedMotionChange = (event) => {
      reducedMotionRef.current = event.matches;
      initPixels();
    };

    const resizeObserver = new ResizeObserver(() => {
      initPixels();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    mediaQuery.addEventListener(
      "change",
      handleReducedMotionChange,
    );

    return () => {
      resizeObserver.disconnect();

      mediaQuery.removeEventListener(
        "change",
        handleReducedMotionChange,
      );

      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [initPixels]);

  return (
    <div
      ref={containerRef}
      className={`pixel-card ${className}`}
      style={style}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={finalNoFocus ? undefined : handleFocus}
      onBlur={finalNoFocus ? undefined : handleBlur}
      tabIndex={finalNoFocus ? -1 : 0}
    >
      <canvas
        ref={canvasRef}
        className="pixel-canvas"
        aria-hidden="true"
      />

      {children}
    </div>
  );
}


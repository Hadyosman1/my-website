"use client";

import { cn } from "@/lib/utils";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

const ScrollToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const visibleRef = useRef(false);

  // motion values for visibility (0..1) and progress (0..1)
  const visibleMV = useMotionValue(0);
  const visibleSpring = useSpring(visibleMV, { stiffness: 300, damping: 28 });
  const opacity = useTransform(visibleSpring, (v) => v);
  const y = useTransform(visibleSpring, (v) => (1 - v) * 18); // 18px translate when hidden
  const scale = useTransform(visibleSpring, (v) => 0.95 + v * 0.05);

  const progressMV = useMotionValue(0);
  const progressSpring = useSpring(progressMV, { stiffness: 400, damping: 30 });

  useEffect(() => {
    const update = () => {
      if (typeof window === "undefined") return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const p =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      const rounded = Math.round(p * 1000) / 1000;
      const isVisible = scrollTop > 200;

      // only set state when visibility actually toggles (keeps aria/tab stable)
      if (isVisible !== visibleRef.current) {
        visibleRef.current = isVisible;
        setVisible(isVisible);
        visibleMV.set(isVisible ? 1 : 0);
      }

      // set motion value (spring will animate it) — avoids animate overload type issues
      if (Math.abs(rounded - progressMV.get()) > 0.002) {
        progressMV.set(rounded);
      }
    };

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          update();
          ticking = false;
        });
        ticking = true;
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [visibleMV, progressMV]);

  const handleClick = () => {
    if (typeof window === "undefined") return;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // SVG geometry (smaller)
  const size = 48;
  const stroke = 3;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  // derive dashOffset from progressSpring (motion value) using a transform
  const dashOffsetMV = useTransform(
    progressSpring,
    (v) => circumference * (1 - v),
  );

  return (
    <motion.button
      initial={false}
      style={{ opacity, y, scale, transformOrigin: "50% 50%" }}
      onClick={handleClick}
      aria-label="Scroll to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={cn("fixed right-4 bottom-20 sm:bottom-4 z-50", {
        "pointer-events-none invisible": !visible,
      })}
    >
      <motion.div
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="bg-accent relative flex size-12 items-center justify-center rounded-full shadow-lg ring-1 ring-slate-900/5 dark:ring-white/6"
        style={{ willChange: "transform, opacity" }}
      >
        <svg
          className="absolute inset-0 h-full w-full"
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          fill="none"
          aria-hidden
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="rgba(15, 23, 42, 0.06)"
            strokeWidth={stroke}
          />
          <motion.circle
            style={{
              rotate: -90,
              transformOrigin: "50% 50%",
              strokeDashoffset: dashOffsetMV,
            }}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="var(--primary)"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
          />
        </svg>

        <svg
          className="relative h-4 w-4 text-slate-800 dark:text-slate-100"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden
        >
          <path
            d="M12 5v14"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 11.5L12 5.5 6 11.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </motion.button>
  );
};

export default ScrollToTopButton;

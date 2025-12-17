"use client";

import {
  useMotionValue,
  motion,
  useMotionTemplate,
  animate,
} from "motion/react";
import { useEffect } from "react";

const GradientGlow = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const opacity = useMotionValue(0);

  const translate = useMotionTemplate`translate(${x}px, ${y}px)`;

  useEffect(() => {
    const header = document.getElementById("website-header");
    if (!header) return;

    const handleMouseEnter = () =>
      animate(opacity, 1, {
        type: "spring",
        stiffness: 120,
        damping: 20,
        duration: 0.3,
      });
    const handleMouseLeave = () =>
      animate(opacity, 0, {
        type: "spring",
        stiffness: 120,
        damping: 20,
        duration: 0.3,
      });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = header.getBoundingClientRect();
      animate(x, e.clientX - rect.left - 50, {
        type: "tween",
        stiffness: 150,
        duration: 0.3,
      });
      animate(y, e.clientY - rect.top - 25, {
        type: "tween",
        stiffness: 150,
        duration: 0.3,
      });
    };

    header.addEventListener("mouseenter", handleMouseEnter);
    header.addEventListener("mouseleave", handleMouseLeave);
    header.addEventListener("mousemove", handleMouseMove);

    return () => {
      header.removeEventListener("mouseenter", handleMouseEnter);
      header.removeEventListener("mouseleave", handleMouseLeave);
      header.removeEventListener("mousemove", handleMouseMove);
    };
  }, [x, y, opacity]);

  return (
    <motion.div
      style={{
        position: "absolute",
        width: 80,
        height: 50,
        borderRadius: "50%",
        background:
          "radial-gradient(circle, var(--primary), var(--primary), var(--secondary))",
        boxShadow: "0 0 0 50px 25px var(--primary)",
        pointerEvents: "none",
        filter: "blur(50px)",
        zIndex: 0,
        transform: translate,
        opacity: opacity,
      }}
    />
  );
};

export default GradientGlow;

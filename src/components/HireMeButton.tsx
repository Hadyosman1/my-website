"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { WorkflowIcon } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";

interface HireMeButtonProps {
  href?: string;
  onClick?: () => void;
  size?: "default" | "sm" | "lg" | "icon" | "icon-sm" | "icon-lg";
  className?: string;
  variant?:
    | "default"
    | "outline"
    | "secondary"
    | "ghost"
    | "link"
    | "destructive";
}

const HireMeButton = ({
  href = "#contact",
  onClick,
  size = "lg",
  className,
  variant = "default",
}: HireMeButtonProps) => {
  const buttonContent = (
    <motion.div
      className="relative inline-flex items-center justify-center gap-2"
      whileHover={{ gap: 3 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      {/* Subtle background pulse */}
      <motion.div
        className="bg-primary/10 absolute inset-0 rounded-[inherit]"
        animate={{
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Icon */}
      <motion.div
        whileHover={{ rotate: [0, -10, 10, 0] }}
        transition={{ duration: 0.5 }}
      >
        <WorkflowIcon className="size-4.5" />
      </motion.div>

      {/* Text */}
      <span className="relative z-10 font-semibold">Hire Me</span>


      {/* Underline effect on hover */}
      <motion.div
        className="bg-primary absolute bottom-0 left-0 h-0.5 rounded-full"
        initial={{ width: 0 }}
        whileHover={{ width: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />
    </motion.div>
  );

  const baseClassName = cn(
    "relative overflow-hidden rounded-full transition-all duration-300",
    "hover:shadow-lg hover:shadow-primary/20",
    "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
    className,
  );

  if (href && !onClick) {
    return (
      <Button asChild size={size} variant={variant} className={baseClassName}>
        <Link href={href}>{buttonContent}</Link>
      </Button>
    );
  }

  return (
    <Button
      size={size}
      variant={variant}
      className={baseClassName}
      onClick={onClick}
    >
      {buttonContent}
    </Button>
  );
};

export default HireMeButton;

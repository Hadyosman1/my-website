"use client";

import { cn } from "@/lib/utils";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { navItems } from "./data";

const MotionButton = motion.create(Button);
const MotionDiv = motion.create("div");

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

interface Props {
  className?: string;
}

const NavItems = ({ className }: Props) => {
  const pathname = usePathname();
  const [activeHref, setActiveHref] = useState("");

  useEffect(() => {
    setActiveHref(`${pathname}${window.location.hash}`);
  }, [pathname]);

  useEffect(() => {
    const homeMain = document.getElementById("home-main");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveHref(`/#${entry.target.id}`);
        });
      },
      { threshold: 0.3, root: null, rootMargin: "-8%" },
    );

    const sections = homeMain?.querySelectorAll("section[id]") || [];
    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <motion.nav
      initial="hidden"
      animate="visible"
      transition={{ staggerChildren: 0.2, ease: "easeInOut" }}
      className={cn("flex gap-1", className)}
    >
      {Object.values(navItems).map((item) => (
        <MotionDiv key={item.href} className="h-full" variants={itemVariants}>
          <MotionButton
            asChild
            variant="ghost"
            size="sm"
            className={cn("group relative h-full! min-h-9", {
              "bg-accent": activeHref === item.href,
            })}
            onClick={() => setActiveHref(item.href)}
          >
            <Link href={item.href}>
              {item.icon}
              <span className="font-medium">{item.label}</span>
              <div
                className={cn(
                  "bg-primary absolute bottom-0 left-0 h-1 w-full rounded-b-2xl opacity-0 transition-all duration-300 ease-in-out group-hover:opacity-100",
                  {
                    "opacity-100": activeHref === item.href,
                  },
                )}
              />
            </Link>
          </MotionButton>
        </MotionDiv>
      ))}
    </motion.nav>
  );
};

export default NavItems;

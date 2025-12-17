"use client";

import { cn } from "@/lib/utils";
import { motion } from "motion/react";

interface Props {
  icon?: React.ReactNode;
  title: string;
  className?: string;
  iconClassName?: string;
}

const SectionHeading = ({ icon, title, className, iconClassName }: Props) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      viewport={{ once: true }}
      className={cn("flex items-center gap-3", className)}
    >
      {icon && (
        <div
          className={cn(
            "bg-primary/15 text-primary outline-primary grid size-9 place-content-center rounded-md p-2 shadow-md outline-2 md:size-11 [&_svg]:size-5 md:[&_svg]:size-7",
            iconClassName,
          )}
        >
          {icon}
        </div>
      )}
      <h2 className="from-primary to-foreground bg-linear-to-tr bg-clip-text text-2xl font-bold text-transparent md:text-3xl lg:text-4xl">
        {title}
      </h2>
    </motion.div>
  );
};

export default SectionHeading;

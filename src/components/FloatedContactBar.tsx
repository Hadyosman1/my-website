"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { CONTACT_ITEMS } from "@/data/contact";
import { motion } from "motion/react";
import Link from "next/link";
import { Button } from "./ui/button";

const FloatedContactBar = () => {
  return (
    <motion.nav
      className="bg-card/70 text-muted-foreground outline-border fixed bottom-5 left-1/2 flex h-13 w-fit -translate-x-1/2 overflow-hidden rounded-full shadow-sm outline-2 backdrop-blur-sm"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <TooltipProvider>
        {CONTACT_ITEMS.map((item) => (
          <Tooltip key={item.id}>
            <TooltipTrigger asChild>
              <Button
                className="h-full rounded-none first:ps-3 last:pe-3 w-14"
                variant={"ghost"}
                size={"icon-lg"}
                asChild
              >
                <Link href={item.href}>
                  <item.icon
                    className="size-6!"
                    style={{ color: item.color }}
                  />
                  <span className="sr-only">{item.label}</span>
                </Link>
              </Button>
            </TooltipTrigger>
            <TooltipContent
              side="top"
              style={
                {
                  background: item.color,
                  "--shape-color": item.color,
                } as React.CSSProperties
              }
              className="text-background"
            >
              <p className="font-semibold">{item.label}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </TooltipProvider>
    </motion.nav>
  );
};

export default FloatedContactBar;

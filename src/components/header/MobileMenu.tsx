"use client";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { useState } from "react";
import NavItems from "./NavItems";
import { Button } from "../ui/button";

type Props = {
  className?: string;
};

export default function MobileMenu({ className }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild className={className}>
        <Button variant="outline" size="icon" className="rounded-full">
          <Menu />
          <span className="sr-only">Open mobile navigation menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent dir="rtl" side="right">
        <SheetHeader>
          <SheetTitle className="text-left">Navigation Links</SheetTitle>
          <SheetDescription className="sr-only">
            Choose from list of navigation links
          </SheetDescription>
        </SheetHeader>
        <div
          onClick={(e) => {
            const target = e.target as HTMLElement;
            if (target.tagName === "A") setOpen(false);
          }}
          className="flex-1 overflow-y-auto"
        >
          <NavItems className="flex grow flex-col items-center justify-center gap-2" />
        </div>
      </SheetContent>
    </Sheet>
  );
}

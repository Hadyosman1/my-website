import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full border font-medium w-fit whitespace-nowrap shrink-0 gap-1 [&>svg]:size-3 [&>svg]:pointer-events-none overflow-hidden transition-all duration-200 focus-visible:ring-[3px]",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/90",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/90",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "text-foreground border-border hover:bg-accent/30 hover:text-accent-foreground",

        // NEW VARIANTS 🎉
        soft: "bg-primary/10 text-primary border-transparent hover:bg-primary/20",
        subtle: "bg-muted text-muted-foreground border-transparent",
        outlineStrong: "border-primary text-primary hover:bg-primary/10",
        elevated: "border-transparent bg-card shadow-sm hover:shadow-md",
        glow: "border-transparent bg-primary/10 text-primary shadow-[0_0_18px_var(--primary)/40] hover:shadow-[0_0_28px_var(--primary)/60]",
      },

      size: {
        xs: "px-1.5 py-0.5 text-[10px]",
        sm: "px-2 py-0.5 text-xs",
        md: "px-2.5 py-0.5 text-xs",
        lg: "px-4 py-1.5 text-sm gap-2.5",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

function Badge({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span";

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };

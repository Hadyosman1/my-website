import { cn } from "@/lib/utils";

type Props = React.ComponentProps<"section">;

const Section = ({ className, children, ...props }: Props) => {
  return (
    <section className={cn("py-10 md:py-14", className)} {...props}>
      {children}
    </section>
  );
};

export default Section;

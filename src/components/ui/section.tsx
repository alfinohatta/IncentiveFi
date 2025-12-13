import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

const Section = ({ className, ...props }: HTMLAttributes<HTMLElement>) => (
  <section
    className={cn("py-16 sm:py-20 md:py-24 lg:py-28", className)}
    {...props}
  />
);
export default Section;

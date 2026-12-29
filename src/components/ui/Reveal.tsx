import React from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  direction?: "up" | "down" | "left" | "right" | "fade";
}

export function Reveal({
  children,
  className,
}: RevealProps) {
  return (
    <div className={cn("opacity-100 translate-x-0 translate-y-0 scale-100", className)}>
      {children}
    </div>
  );
}

export default Reveal;

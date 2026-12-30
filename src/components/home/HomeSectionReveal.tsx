import type { ReactNode } from "react";
import AnimatedContent from "@/components/ui/AnimatedContent";

export function HomeSectionReveal({ children }: { children: ReactNode }) {
  return (
    <AnimatedContent
      className="contents"
      distance={28}
      duration={0.75}
      threshold={0.15}
    >
      {children}
    </AnimatedContent>
  );
}

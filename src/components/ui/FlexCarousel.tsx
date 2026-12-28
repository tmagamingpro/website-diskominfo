"use client";

import type { CSSProperties } from "react";
import { FlexCarouselDigits } from "./flex-carousel/Digits";
import { STYLE } from "./flex-carousel/model";
import type { FlexCarouselProps } from "./flex-carousel/types";
import { useFlexCarouselEngine } from "./flex-carousel/useFlexCarouselEngine";

const FlexCarousel = (props: FlexCarouselProps) => {
  const { cardHeight = 0.5, captions = true, className = "", style } = props;
  const { containerRef, list, active, revealed, focusOpen } =
    useFlexCarouselEngine(props);

  const current = list[active] || list[0];
  const label = current
    ? current.title || current.alt || `Image ${active + 1}`
    : "";

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full cursor-grab touch-pan-y select-none overflow-hidden overscroll-contain outline-none [-webkit-tap-highlight-color:transparent] focus-visible:shadow-[inset_0_0_0_2px_rgba(128,128,140,0.55)] data-[hover=open]:cursor-zoom-in data-[hover=close]:cursor-zoom-out data-[dragging]:cursor-grabbing ${className}`.trim()}
      style={
        {
          ...style,
          "--flex-carousel-half": `${Math.min(Math.max(cardHeight, 0.05), 1) * 50}%`,
        } as CSSProperties
      }
      role="region"
      aria-roledescription="carousel"
      aria-label="Image carousel"
      tabIndex={0}
    >
      <style>{STYLE}</style>
      {captions && current && revealed && (
        <div
          className="pointer-events-none absolute inset-x-0 top-[calc(50%_+_var(--flex-carousel-half)_*_var(--flex-carousel-lift,1)_+_22px)] flex flex-col items-center gap-1.5 px-4 text-center animate-[flex-carousel-reveal_900ms_ease_both] motion-reduce:animate-none"
          aria-hidden="true"
        >
          <span
            key={active}
            className="flex max-w-full flex-col items-center text-[15px] font-medium leading-[1.35] animate-[flex-carousel-title_520ms_cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none"
          >
            {current.title || current.alt}
            {current.subtitle && (
              <span className="font-normal opacity-60">{current.subtitle}</span>
            )}
          </span>
          <span
            className="inline-flex items-center gap-[3px] text-[12px] leading-none tabular-nums opacity-50 transition-opacity duration-[400ms] data-[hidden]:opacity-0"
            data-hidden={focusOpen ? "" : undefined}
          >
            <FlexCarouselDigits value={active + 1} />
            <span className="opacity-60">/</span>
            <span>{String(list.length).padStart(2, "0")}</span>
          </span>
        </div>
      )}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {`${label}, ${active + 1} of ${list.length}`}
      </div>
    </div>
  );
};

export default FlexCarousel;

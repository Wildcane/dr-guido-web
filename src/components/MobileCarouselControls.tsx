"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface MobileCarouselControlsProps {
  total: number;
  activeIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onDotClick?: (index: number) => void;
  theme?: "light" | "dark";
  label: string;
}

export function MobileCarouselControls({
  total,
  activeIndex,
  onPrev,
  onNext,
  onDotClick,
  theme = "light",
  label,
}: MobileCarouselControlsProps) {
  const isDark = theme === "dark";

  return (
    <div
      aria-label={`Controles del carrusel de ${label}`}
      className="mt-5 flex items-center justify-between md:hidden"
    >
      {/* Position Indicator Dots */}
      <div className="flex items-center gap-2">
        {Array.from({ length: total }).map((_, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={index}
              type="button"
              aria-label={`Ir a elemento ${index + 1} de ${total}`}
              onClick={() => onDotClick?.(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                isActive
                  ? isDark
                    ? "w-6 bg-sky-400"
                    : "w-6 bg-[#1D4ED8]"
                  : isDark
                    ? "w-2 bg-slate-600"
                    : "w-2 bg-slate-300"
              }`}
            />
          );
        })}
      </div>

      {/* Circular Prev / Next Arrow Buttons */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onPrev}
          aria-label={`Anterior en ${label}`}
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
            isDark
              ? "border-slate-700 bg-slate-800/90 text-white active:bg-slate-700"
              : "border-slate-200 bg-white text-slate-800 shadow-xs active:bg-slate-50"
          }`}
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label={`Siguiente en ${label}`}
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
            isDark
              ? "border-slate-700 bg-slate-800/90 text-white active:bg-slate-700"
              : "border-slate-200 bg-white text-slate-800 shadow-xs active:bg-slate-50"
          }`}
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}

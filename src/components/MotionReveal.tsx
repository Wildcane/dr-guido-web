"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export const CLINICAL_EASE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

/**
 * Lightweight scroll-reveal hook using IntersectionObserver (once: true)
 * with zero per-instance scroll listeners.
 */
function useScrollReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const frame = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return { ref, revealed };
}

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function MotionReveal({
  children,
  className = "",
  delay = 0,
}: MotionRevealProps) {
  const { ref, revealed } = useScrollReveal();

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${Math.round(delay * 1000)}ms`,
      }}
      className={`${revealed ? "reveal-in" : "reveal-pending"} ${className}`}
    >
      {children}
    </div>
  );
}

interface HeadlineRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function HeadlineReveal({
  children,
  className = "",
  delay = 0,
}: HeadlineRevealProps) {
  const { ref, revealed } = useScrollReveal();

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${Math.round(delay * 1000)}ms`,
      }}
      className={`${revealed ? "reveal-in" : "reveal-pending"} ${className}`}
    >
      {children}
    </div>
  );
}

interface AccentLineRevealProps {
  className?: string;
  delay?: number;
}

export function AccentLineReveal({
  className = "h-[3px] w-14 bg-[#1D4ED8]",
  delay = 0.08,
}: AccentLineRevealProps) {
  const { ref, revealed } = useScrollReveal();

  return (
    <div ref={ref} aria-hidden="true" className="overflow-hidden">
      <div
        style={{
          transitionDelay: `${Math.round(delay * 1000)}ms`,
        }}
        className={`rounded-full ${className} ${
          revealed ? "accent-line-in" : "accent-line-pending"
        }`}
      />
    </div>
  );
}

interface MaskedNumberRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function MaskedNumberReveal({
  children,
  className = "",
  delay = 0,
}: MaskedNumberRevealProps) {
  const { ref, revealed } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`inline-block overflow-hidden align-top ${className}`}
    >
      <div
        style={{
          transitionDelay: `${Math.round(delay * 1000)}ms`,
        }}
        className={`${revealed ? "mask-number-in" : "mask-number-pending"}`}
      >
        {children}
      </div>
    </div>
  );
}

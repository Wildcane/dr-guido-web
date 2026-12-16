"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export const CLINICAL_EASE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

/**
 * Reliable scroll-reveal hook combining IntersectionObserver (threshold: 0.15)
 * with a passive scroll-position fallback so elements genuinely fade-up as the
 * user scrolls down and can never remain stuck invisible.
 */
function useScrollReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const checkPosition = () => {
      const rect = element.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.92) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    if (checkPosition()) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            window.removeEventListener("scroll", onScroll);
            break;
          }
        }
      },
      { threshold: 0.15 }
    );

    const onScroll = () => {
      if (checkPosition()) {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };

    observer.observe(element);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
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

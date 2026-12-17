"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type TextAssembleVariant = "headline" | "subtext" | "slide";
type TextAssembleTag =
  | "h1"
  | "h2"
  | "h3"
  | "p"
  | "div"
  | "span"
  | "blockquote";

interface TextAssembleProps {
  /** Required for `variant="headline"` word-by-word assembly, or pass `children` for `subtext` / `slide`. */
  text?: string;
  children?: ReactNode;
  variant?: TextAssembleVariant;
  as?: TextAssembleTag;
  className?: string;
  id?: string;
  /** Base delay in milliseconds before the animation begins. */
  delayMs?: number;
  /** Stagger in milliseconds between words for `variant="headline"` (default: 45ms). */
  staggerMs?: number;
}

/**
 * Lightweight GPU-only typographic reveal using a single IntersectionObserver
 * (`once: true`, zero scroll listeners). Animates only `opacity` and `transform`.
 */
export function TextAssemble({
  text,
  children,
  variant = "subtext",
  as: Tag = "div",
  className = "",
  id,
  delayMs = 0,
  staggerMs = 45,
}: TextAssembleProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (variant === "headline" && text) {
    const words = text.trim().split(/\s+/);

    return (
      <Tag
        ref={ref as never}
        id={id}
        className={className}
        aria-label={text}
      >
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            aria-hidden="true"
            className="inline-block overflow-hidden align-bottom"
          >
            <span
              style={{
                transitionDelay: `${delayMs + idx * staggerMs}ms`,
              }}
              className={`inline-block transition-[opacity,transform] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-[18px] opacity-0"
              }`}
            >
              {word}
              {idx < words.length - 1 ? "\u00A0" : ""}
            </span>
          </span>
        ))}
      </Tag>
    );
  }

  const hiddenTransform =
    variant === "slide" ? "-translate-x-[10px]" : "translate-y-[12px]";
  const durationClass =
    variant === "slide" ? "duration-[350ms]" : "duration-[420ms]";

  return (
    <Tag
      ref={ref as never}
      id={id}
      style={{
        transitionDelay: `${delayMs}ms`,
      }}
      className={`transition-[opacity,transform] ${durationClass} ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible
          ? "translate-x-0 translate-y-0 opacity-100"
          : `${hiddenTransform} opacity-0`
      } ${className}`}
    >
      {text ?? children}
    </Tag>
  );
}

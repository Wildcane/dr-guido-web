"use client";

import { useEffect, useRef, useState } from "react";

interface SeamlessLoopVideoProps {
  src: string;
  crossfadeLeadSeconds?: number;
  className?: string;
}

/**
 * Dual-video crossfade looper for completely seamless infinite playback
 * without any visual jump cut between the end and start of a short clip.
 */
export function SeamlessLoopVideo({
  src,
  crossfadeLeadSeconds = 1.5,
  className = "",
}: SeamlessLoopVideoProps) {
  const videoARef = useRef<HTMLVideoElement | null>(null);
  const videoBRef = useRef<HTMLVideoElement | null>(null);
  const [activeSlot, setActiveSlot] = useState<0 | 1>(0);
  const switchingRef = useRef(false);
  const cleanupTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const videoA = videoARef.current;
    if (!videoA) return;
    videoA.currentTime = 0;
    const playPromise = videoA.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }

    return () => {
      if (cleanupTimerRef.current !== null) {
        window.clearTimeout(cleanupTimerRef.current);
      }
    };
  }, []);

  const handleTimeUpdate = (slot: 0 | 1) => {
    if (slot !== activeSlot || switchingRef.current) return;

    const currentVideo = slot === 0 ? videoARef.current : videoBRef.current;
    const nextVideo = slot === 0 ? videoBRef.current : videoARef.current;
    if (!currentVideo || !nextVideo) return;

    const { duration, currentTime } = currentVideo;
    if (!Number.isFinite(duration) || duration <= crossfadeLeadSeconds + 0.5) {
      return;
    }

    if (duration - currentTime <= crossfadeLeadSeconds) {
      switchingRef.current = true;
      nextVideo.currentTime = 0;
      const playPromise = nextVideo.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }

      const nextSlot: 0 | 1 = slot === 0 ? 1 : 0;
      setActiveSlot(nextSlot);

      if (cleanupTimerRef.current !== null) {
        window.clearTimeout(cleanupTimerRef.current);
      }
      cleanupTimerRef.current = window.setTimeout(() => {
        currentVideo.pause();
        currentVideo.currentTime = 0;
        switchingRef.current = false;
      }, 1050);
    }
  };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <video
        ref={videoARef}
        src={src}
        muted
        playsInline
        preload="auto"
        onTimeUpdate={() => handleTimeUpdate(0)}
        className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
          activeSlot === 0 ? "z-[1] opacity-100" : "z-0 opacity-0"
        }`}
      />
      <video
        ref={videoBRef}
        src={src}
        muted
        playsInline
        preload="auto"
        onTimeUpdate={() => handleTimeUpdate(1)}
        className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
          activeSlot === 1 ? "z-[1] opacity-100" : "z-0 opacity-0"
        }`}
      />
    </div>
  );
}

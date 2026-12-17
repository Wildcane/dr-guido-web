"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface SeamlessLoopVideoProps {
  src: string;
  poster: string;
  crossfadeLeadSeconds?: number;
  className?: string;
}

/**
 * Dual-video crossfade looper with an instant priority poster backdrop
 * and deferred second-video preloading (only after videoA starts playing)
 * to eliminate initial blank frames and double bandwidth downloads.
 */
export function SeamlessLoopVideo({
  src,
  poster,
  crossfadeLeadSeconds = 1.5,
  className = "",
}: SeamlessLoopVideoProps) {
  const videoARef = useRef<HTMLVideoElement | null>(null);
  const videoBRef = useRef<HTMLVideoElement | null>(null);
  const [activeSlot, setActiveSlot] = useState<0 | 1>(0);
  const [videoAPlaying, setVideoAPlaying] = useState(false);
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
      {/* Instant Priority Poster Frame — Zero Blank Screen at Millisecond 0 */}
      <Image
        src={poster}
        alt=""
        fill
        priority
        sizes="100vw"
        className="z-0 object-cover object-center"
      />

      {/* Primary Video (Immediate Streaming) */}
      <video
        ref={videoARef}
        src={src}
        poster={poster}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        onPlaying={() => setVideoAPlaying(true)}
        onTimeUpdate={() => handleTimeUpdate(0)}
        className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
          activeSlot === 0 ? "z-[2] opacity-100" : "z-[1] opacity-0"
        }`}
      />

      {/* Secondary Crossfade Video (Preloads Only After videoA Starts Playing) */}
      <video
        ref={videoBRef}
        src={src}
        loop
        muted
        playsInline
        preload={videoAPlaying ? "metadata" : "none"}
        onTimeUpdate={() => handleTimeUpdate(1)}
        className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
          activeSlot === 1 ? "z-[2] opacity-100" : "z-[1] opacity-0"
        }`}
      />
    </div>
  );
}

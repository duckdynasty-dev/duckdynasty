"use client";

import useSounds from "@/hooks/useSounds";
import { usePayNow } from "@/lib/store/pay-now";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useMemo } from "react";

type AnimatedWebPProps = {
  posterSrc: string;
  animSrc: string;
  alt: string;
  trigger?: "click" | "hover";
  restartOnPlay?: boolean;
  className?: string;
  posterWidth: number;
  posterHeight: number;
  animWidth: number;
  animHeight: number;
  label?: string;
  /** Transition duration (ms) */
  transitionMs?: number;
  classNameImageStatic: string;
  classNameWebp: string;
};

export default function AnimatedWebP({
  posterSrc,
  animSrc,
  alt,
  trigger = "click",
  restartOnPlay = true,
  className,
  posterWidth,
  posterHeight,
  animWidth,
  animHeight,
  label = "Play animation",
  transitionMs = 200,
  classNameImageStatic,
  classNameWebp,
}: AnimatedWebPProps) {
  const { isPlaying, setIsPlaying } = usePayNow((store) => store);

  const stableBuster = useMemo(() => String(Date.now()), []);
  const animSrcWithBuster = useMemo(() => {
    if (!isPlaying) return animSrc; // preload while hidden
    const buster = restartOnPlay ? String(Date.now()) : stableBuster;
    const sep = animSrc.includes("?") ? "&" : "?";
    return `${animSrc}${sep}v=${buster}`;
  }, [isPlaying, animSrc, restartOnPlay, stableBuster]);
  const { hatchSfx } = useSounds();

  // Click can only start once; subsequent clicks are ignored while playing
  const onClick = () => {
    if (trigger === "click" && !isPlaying) {
      setIsPlaying(true);
    }
  };

  const onMouseEnter = () => {
    if (trigger === "hover") setIsPlaying(true);
  };
  const onMouseLeave = () => {
    if (trigger === "hover") setIsPlaying(false);
  };

  return (
    <button
      type="button"
      onMouseDown={hatchSfx}
      aria-pressed={isPlaying}
      aria-label={label}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={cn(className)}
      onKeyDown={(e) => {
        if (
          trigger === "click" &&
          !isPlaying &&
          (e.key === "Enter" || e.key === " ")
        ) {
          e.preventDefault();
          setIsPlaying(true);
        }
      }}
      style={{
        position: "relative",
        width: Math.max(posterWidth, animWidth),
        height: Math.max(posterHeight, animHeight),
        overflow: "hidden",
      }}
    >
      {/* Poster (static) */}
      <Image
        src={posterSrc}
        alt={alt}
        width={posterWidth}
        height={posterHeight}
        unoptimized
        priority={false}
        draggable={false}
        style={{
          objectFit: "contain",
          opacity: isPlaying ? 0 : 1,
          transition: `opacity ${transitionMs}ms ease-in-out`,
        }}
        className={cn(classNameImageStatic)}
      />

      {/* Animated WebP */}
      <Image
        src={animSrcWithBuster}
        alt={alt}
        width={animWidth}
        height={animHeight}
        unoptimized
        priority={false}
        draggable={false}
        style={{
          objectFit: "contain",
          opacity: isPlaying ? 1 : 0,
          transition: `opacity ${transitionMs}ms ease-in-out`,
        }}
        className={cn(classNameWebp)}
      />
    </button>
  );
}

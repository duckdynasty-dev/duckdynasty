/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function PixelVolumeSlider({
  className,
  onVolumeChange,
  onMuteChange,
}: {
  className?: string;
  onVolumeChange?: (value: number) => void;
  onMuteChange?: (muted: boolean) => void;
}) {
  const [volume, setVolume] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  const barRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Load Audio
  useEffect(() => {
    audioRef.current = new Audio("/sfx/egg-market.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = volume;
    audioRef.current.play().catch(() => {});
  }, []);

  const barWidth = 260;
  const handleSize = 16;
  const LEFT_PADDING = 0;
  const RIGHT_PADDING = 35;

  const INNER_WIDTH = barWidth - LEFT_PADDING - RIGHT_PADDING;
  const handlePosition = volume * (INNER_WIDTH - handleSize);

  //   // 🔊 MUTE TOGGLE
  //   const toggleMute = () => {
  //     const newMuted = !isMuted;
  //     setIsMuted(newMuted);

  //     if (onMuteChange) onMuteChange(newMuted);
  //   };

  const updateVolume = (clientX: number) => {
    if (!barRef.current) return;

    const rect = barRef.current.getBoundingClientRect();
    let x = clientX - rect.left - LEFT_PADDING;

    x = Math.max(0, Math.min(x, INNER_WIDTH - handleSize));

    const newVol = x / (INNER_WIDTH - handleSize);

    setVolume(newVol);

    // if slider moved while muted → unmute
    if (newVol > 0 && isMuted) {
      setIsMuted(false);
      if (onMuteChange) onMuteChange(false);
    }

    if (onVolumeChange) onVolumeChange(newVol);

    if (audioRef.current) {
      if (newVol <= 0) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      } else {
        audioRef.current.volume = newVol;
        audioRef.current.play().catch(() => {});
      }
    }
  };

  const startDrag = () => {
    const move = (e: MouseEvent) => updateVolume(e.clientX);
    const stop = () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", stop);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", stop);
  };

  // Keep music in sync with mute state
  useEffect(() => {
    const effectiveVolume = isMuted ? 0 : volume;

    if (onVolumeChange) onVolumeChange(effectiveVolume);

    if (audioRef.current) {
      if (effectiveVolume <= 0) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      } else {
        audioRef.current.volume = effectiveVolume;
        audioRef.current.play().catch(() => {});
      }
    }
  }, [isMuted, volume]);

  return (
    <div className={`flex flex-col items-center gap-2 ${className || ""}`}>
      {/* MUTE BUTTON (NO UI CHANGES, USES YOUR ICONS) */}

      <div className="flex items-center select-none">
        <Image
          src="/left-music.png"
          alt="left"
          width={20}
          height={40}
          className="pixelated"
        />

        <div
          ref={barRef}
          className="relative pixelated"
          style={{
            width: barWidth,
            height: 40,
            backgroundImage: "url(/center-music.png)",
            backgroundRepeat: "repeat-x",
            cursor: "pointer",
          }}
          onMouseDown={(e) => updateVolume(e.clientX)}
        >
          <div className="bg-[#1B1D28] w-full absolute mt-[14px]">
            <div
              style={{
                top: 12,
                left: LEFT_PADDING,
                width: handlePosition + handleSize,
                height: 8,
                background: "#F1A900",
                border: "2px solid #1B1D28",
              }}
            />
          </div>

          <motion.div
            onMouseDown={startDrag}
            className="absolute cursor-pointer mt-[2px]"
            style={{
              top: 8,
              left: LEFT_PADDING + handlePosition,
              width: handleSize,
              height: handleSize,
              background: "#F1A900",
              border: "2px solid #1B1D28",
              imageRendering: "pixelated",
            }}
            whileTap={{ scale: 0.95 }}
          />
        </div>

        <Image
          src="/right-music.png"
          alt="right"
          width={20}
          height={40}
          className="pixelated"
        />
      </div>
    </div>
  );
}

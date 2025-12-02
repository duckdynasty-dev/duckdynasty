/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import React from "react";

type Props = {
  className?: string;
  timeLeft?: string; // "16h 32m"
  timeLeftSeconds?: number; // remaining time in seconds
  initialSeconds?: number; // total cooldown time in seconds
};

export default function CooldownProgress({
  className,
  timeLeft,
  timeLeftSeconds = 0,
  initialSeconds = 0,
}: Props) {
  // -----------------------------
  // Compute the progress percentage
  // -----------------------------
  const progressPct =
    initialSeconds > 0
      ? ((initialSeconds - timeLeftSeconds) / initialSeconds) * 100
      : 0;

  const pct = Math.min(100, Math.max(0, progressPct));
  const showProgress = pct > 0;

  return (
    <div className={cn("w-full flex flex-col gap-[4px]", className)}>
      {/* Progress Bar */}
      <div
        className="
          h-6 w-full bg-[#1B1D28]
          relative
          border-[1.5px] border-[#001E38]
        "
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        {/* FILL */}
        {showProgress && (
          <div
            className="
              h-full relative transition-[width] duration-300 ease-out
              bg-[linear-gradient(90deg,#199789_32%,rgba(25,151,137,0)_32%),#1B1D28]
              shadow-[inset_0_-4px_0_rgba(0,0,0,0.16),inset_0_4px_0_rgba(255,255,255,0.16)]
            "
            style={{ width: `${pct}%` }}
          >
            <span className="pointer-events-none absolute inset-x-0 top-0 h-[22px] bg-[#199789]" />
          </div>
        )}

        {/* CENTERED TIME */}
        {timeLeft && (
          <div className="absolute inset-0 flex items-center justify-center z-[99]">
            <span className={cn(jersey.className, "ty-h6 text-[#FFFBF9]")}>
              {timeLeft}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import React from "react";

type Props = {
  current: any;
  total: any;
  label?: string;
  className?: string;
  timeLeft?: string;
};

export default function MintProgress({
  current,
  total,
  label = "MINTED",
  className,
  timeLeft,
}: Props) {
  const pct = total > 0 ? Math.min(100, (current / total) * 100) : 0;
  const showProgress = current > 0 && pct > 0;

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
        aria-valuenow={current}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label={label}
      >
        {/* Only show if > 0 */}
        {showProgress && (
          <div
            className="h-full bg-[#199789] relative  bg-[linear-gradient(90deg,#199789_32%,rgba(25,151,137,0)_32%),#1B1D28] shadow-[inset_0_-4px_0_rgba(0,0,0,0.16),inset_0_4px_0_rgba(255,255,255,0.16)] transition-[width] duration-300 ease-out"
            style={{ width: `${pct}%` }}
          >
            {/* Top inner ridge */}
            <span className="pointer-events-none absolute inset-x-0 top-0 h-[4px] bg-[#199789]" />
          </div>
        )}

        <div className="absolute left-0 top-0 z-[99] flex items-baseline justify-between pl-2">
          <span className={cn(jersey.className, "ty-h6 text-[#1B1D28]")}>
            <span className="text-[#FFFBF9]">{timeLeft}</span>
          </span>
        </div>
        {current || total ? (
          <div className="absolute right-0 top-0 z-[99] flex items-baseline justify-between pr-2">
            <span className={cn(jersey.className, "ty-h6 ")}>
              <span className="text-[#FFFBF9]">{current}</span>
              <span className="mx-1 text-[#9CA3AF]">/</span>
              <span className="text-[#9CA3AF]">{total}</span>
            </span>
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}

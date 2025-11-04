// components/PixelBadge.tsx
"use client";
import React from "react";

type Props = {
  text: string;
  className?: string; // size overrides if you want
};

/**
 * Pixel-beveled capsule with thick outline, inner highlights, and a tiny base shadow.
 * Colors are hard-coded to match the screenshot; tweak the hex values if needed.
 */
export default function PixelBadge({ text, className }: Props) {
  return (
    <span className={`relative inline-block ${className ?? ""}`}>
      {/* base/drop shadow */}
      <span className="absolute inset-x-2 bottom-0 h-[6px] rounded-[18px] bg-[#0b0f1a] opacity-90 pointer-events-none" />

      {/* badge */}
      <span
        className="
          relative inline-flex items-center justify-center
          px-5 py-2 rounded-[20px]
          border-[4px] border-[#0d2e55] 
          bg-[#d5ccff]
          shadow-[inset_0_14px_0_0_#eef0ff,inset_0_-16px_0_0_#0d2a53]
        "
        style={{
          imageRendering: "pixelated",
          WebkitFontSmoothing: "none",
          MozOsxFontSmoothing: "grayscale",
        }}
      >
        {/* inner rim (gives that lighter rim close to the border) */}
        <span className="pointer-events-none absolute inset-0 rounded-[14px] shadow-[inset_0_0_0_4px_#5aa5ff22]" />

        {/* corner nicks to mimic the pixel corners */}
        <span className="pointer-events-none absolute -left-1 top-2 w-3 h-3 rounded-md bg-[#b9c8ff] border-[3px] border-[#0d2e55]" />
        <span className="pointer-events-none absolute -right-1 top-2 w-3 h-3 rounded-md bg-[#b9c8ff] border-[3px] border-[#0d2e55]" />
        <span className="pointer-events-none absolute -left-1 bottom-2 w-3 h-3 rounded-md bg-[#a1b8ff] border-[3px] border-[#0d2e55]" />
        <span className="pointer-events-none absolute -right-1 bottom-2 w-3 h-3 rounded-md bg-[#a1b8ff] border-[3px] border-[#0d2e55]" />

        {/* text */}
        <span className="font-[family-name:var(--pixel,_'Press_Start_2P',_monospace)] text-[14px] leading-none tracking-tight text-[#2a2016]">
          {text}
        </span>
      </span>
    </span>
  );
}

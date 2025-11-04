"use client";
import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import Image from "next/image";
import React from "react";

interface PixelButtonProps {
  label: string;
  onClick?: () => void;
  className?: string;
}

const PixelButton = ({ label, onClick, className = "" }: PixelButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative inline-flex items-stretch justify-center select-none pointer-events-auto",
        "transition-all duration-100 active:translate-y-[1px] hover:brightness-110",
        className
      )}
      style={{
        imageRendering: "pixelated",
        padding: 0,
      }}
    >
      {/* Left Cap */}
      <div className="relative flex-shrink-0 w-[22px] h-[40px] sm:h-[48px]">
        <Image
          src="/btn-hud/yellow/left.png"
          alt="left cap"
          fill
          className="object-fill"
          priority
        />
      </div>

      {/* Middle stretch (seamless fill) */}
      <div
        className={cn(
          "relative flex items-center justify-center h-[40px] sm:h-[48px]"
        )}
      >
        {/* Fill background seamlessly */}
        <div className="absolute inset-0">
          <Image
            src="/btn-hud/yellow/center.png"
            alt="center"
            fill
            className="object-fill w-full h-full"
            priority
          />
        </div>

        {/* Label */}
        <span
          className={cn(
            jersey.className,
            "relative z-10 text-[#302301] ty-h6 leading-none whitespace-nowrap"
          )}
        >
          {label}
        </span>
      </div>

      {/* Right Cap */}
      <div className="relative flex-shrink-0 w-[22px] h-[40px] sm:h-[48px]">
        <Image
          src="/btn-hud/yellow/right.png"
          alt="right cap"
          fill
          className="object-fill"
          priority
        />
      </div>
    </button>
  );
};

export default PixelButton;

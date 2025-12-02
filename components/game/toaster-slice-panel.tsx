/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface NineSlicePanelProps {
  children?: React.ReactNode;
  className?: string;

  bg5Image: string;

  corners: {
    bg1Image: string; // top-left
    bg3Image: string; // top-right
    bg7Image: string; // bottom-left
    bg9Image: string; // bottom-right
  };

  edges: {
    bg2Image: string; // top
    bg8Image: string; // bottom
    bg4Image: string; // left
    bg6Image: string; // right
  };
}

const NineSlicePanel = ({
  children,
  className = "",
  corners,
  edges,
  bg5Image,
}: NineSlicePanelProps) => {
  const [mounted, setMounted] = useState(false);
  const [cornerSize, setCornerSize] = useState({ w: 60, h: 60 });
  const cornerRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => setMounted(true), []);

  // Optional: auto-detect corner size dynamically
  useEffect(() => {
    if (cornerRef.current) {
      const { naturalWidth, naturalHeight } = cornerRef.current;
      if (naturalWidth && naturalHeight) {
        setCornerSize({ w: naturalWidth, h: naturalHeight });
      }
    }
  }, [mounted]);

  if (!mounted) return null;

  const { w, h } = cornerSize;

  return (
    <div
      className={cn("relative w-full h-auto")}
      style={{
        padding: `${h}px ${w}px`,
      }}
    >
      {/* ---- Center Background ---- */}
      <div
        className={cn(
          "z-[5] bg-repeat image-rendering-pixelated flex items-center justify-center w-full h-full",
          className
        )}
        style={{
          backgroundImage: `url(${bg5Image})`,
          backgroundSize: "auto",
        }}
      >
        {children}
      </div>

      {/* ---- Corners ---- */}
      <Image
        ref={cornerRef}
        src={corners.bg1Image}
        alt="top-left"
        width={w}
        height={h}
        className="absolute top-[40px] left-[40px] image-rendering-pixelated pointer-events-none select-none"
        priority
      />
      <Image
        src={corners.bg3Image}
        alt="top-right"
        width={w}
        height={h}
        className="absolute top-[40px] right-[40px] image-rendering-pixelated pointer-events-none select-none"
        priority
      />
      <Image
        src={corners.bg7Image}
        alt="bottom-left"
        width={w}
        height={h}
        className="absolute bottom-[40px] left-[40px] image-rendering-pixelated pointer-events-none select-none"
        priority
      />
      <Image
        src={corners.bg9Image}
        alt="bottom-right"
        width={w}
        height={h}
        className="absolute bottom-[40px] right-[40px] image-rendering-pixelated pointer-events-none select-none"
        priority
      />

      {/* ---- Edges ---- */}
      {/* Top */}
      <div
        className="absolute top-[40px] overflow-hidden"
        style={{
          left: `${w}px`,
          right: `${w}px`,
          height: `${h}px`,
        }}
      >
        <Image
          src={edges.bg2Image}
          alt="top-edge"
          fill
          className="object-fill image-rendering-pixelated pointer-events-none select-none"
          priority
        />
      </div>

      {/* Bottom */}
      <div
        className="absolute bottom-[40px] overflow-hidden"
        style={{
          left: `${w}px`,
          right: `${w}px`,
          height: `${h}px`,
        }}
      >
        <Image
          src={edges.bg8Image}
          alt="bottom-edge"
          fill
          className="object-fill image-rendering-pixelated pointer-events-none select-none"
          priority
        />
      </div>

      {/* Left */}
      <div
        className="absolute left-[40px] overflow-hidden"
        style={{
          top: `${h}px`,
          bottom: `${h}px`,
          width: `${w}px`,
        }}
      >
        <Image
          src={edges.bg4Image}
          alt="left-edge"
          fill
          className="object-fill image-rendering-pixelated pointer-events-none select-none"
          priority
        />
      </div>

      {/* Right */}
      <div
        className="absolute right-[40px] overflow-hidden"
        style={{
          top: `${h}px`,
          bottom: `${h}px`,
          width: `${w}px`,
        }}
      >
        <Image
          src={edges.bg6Image}
          alt="right-edge"
          fill
          className="object-fill image-rendering-pixelated pointer-events-none select-none"
          priority
        />
      </div>
    </div>
  );
};

export default NineSlicePanel;

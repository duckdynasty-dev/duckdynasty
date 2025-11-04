"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";

interface NineSlicePanelProps {
  children?: React.ReactNode;
  className?: string;

  bg5Image: string;

  corners: {
    bg1Image: string;
    bg3Image: string;
    bg7Image: string;
    bg9Image: string;
  };

  edges: {
    bg2Image: string;
    bg8Image: string;
    bg4Image: string;
    bg6Image: string;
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
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div
      className={`relative w-full h-auto grid grid-cols-[86px_1fr_86px] grid-rows-[86px_1fr_86px] overflow-hidden ${className}`}
    >
      {/* ---- Corners ---- */}
      <Image
        src={corners.bg1Image}
        alt="top-left"
        width={87}
        height={86}
        className="absolute top-[0.7px] left-0 pointer-events-none select-none image-rendering-pixelated"
        priority
      />
      <Image
        src={corners.bg3Image}
        alt="top-right"
        width={87}
        height={86}
        className="absolute top-[0.7px] right-0 pointer-events-none select-none image-rendering-pixelated"
        priority
      />
      <Image
        src={corners.bg7Image}
        alt="bottom-left"
        width={88}
        height={90}
        className="absolute bottom-[0px] left-[0px] pointer-events-none select-none image-rendering-pixelated"
        priority
      />
      <Image
        src={corners.bg9Image}
        alt="bottom-right"
        width={90}
        height={90}
        className="absolute bottom-[0px] -right-[0.4px] pointer-events-none select-none image-rendering-pixelated"
        priority
      />

      {/* ---- Edges ---- */}
      {/* Top Edge */}
      <div className="absolute top-[0.7px] left-[86px] right-[86px] h-[86px] overflow-hidden">
        <Image
          src={edges.bg2Image}
          alt="top-edge"
          width={100}
          height={86}
          className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none image-rendering-pixelated"
          priority
        />
      </div>

      {/* Bottom Edge */}
      <div className="absolute bottom-[0.5px] left-[86px] right-[86px] h-[86px] overflow-hidden">
        <Image
          src={edges.bg8Image}
          alt="bottom-edge"
          width={1920}
          height={86}
          className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none image-rendering-pixelated"
          priority
        />
      </div>

      {/* Left Edge */}
      <div className="absolute top-[85px] bottom-[86px] left-0 w-[88px] overflow-hidden">
        <Image
          src={edges.bg4Image}
          alt="left-edge"
          width={88}
          height={1080}
          className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none image-rendering-pixelated"
          priority
        />
      </div>

      {/* Right Edge */}
      <div className="absolute top-[84px] bottom-[86px] right-0 w-[86px] overflow-hidden">
        <Image
          src={edges.bg6Image}
          alt="right-edge"
          width={86}
          height={1080}
          className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none image-rendering-pixelated "
          priority
        />
      </div>

      {/* ---- Center ---- */}
      <div
        className="absolute top-[20px] bottom-[20px] left-[20px] right-[20px] bg-repeat image-rendering-pixelated flex items-center justify-center z-[9]"
        style={{
          backgroundImage: `url(${bg5Image})`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default NineSlicePanel;

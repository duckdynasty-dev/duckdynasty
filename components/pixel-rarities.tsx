"use client";

import React from "react";
import { jersey } from "@/public/fonts";
import { cn } from "@/lib/utils";

interface PixelRarities {
  text: string;
  className: string;
}

export default function PixelRarities({ text, className }: PixelRarities) {
  return (
    <>
      <h1
        className={cn(jersey.className, className, "pixel-outline drop")}
        dangerouslySetInnerHTML={{ __html: text }}
      />

      <style jsx>{`
        /* Crisp edges for the pixel look */
        .pixel-outline {
          image-rendering: pixelated;
          -webkit-font-smoothing: none;
          -moz-osx-font-smoothing: grayscale;
          letter-spacing: -0.02em;
        }
        /* Thick 8-bit border via layered text-shadow */
        .pixel-outline {
          text-shadow:
            /* 1px ring */ -2px 0 #1b1d28, 2px 0 #1b1d28,
            0 -2px #1b1d28, 0 2px #1b1d28, /* diagonals */ -2px -2px #1b1d28,
            2px -2px #1b1d28, -2px 2px #1b1d28, 2px 2px #1b1d28,
            /* 2px ring for chunkier outline */ -3px 0 #1b1d28, 3px 0 #1b1d28,
            0 -3px #1b1d28, 0 3px #1b1d28, -3px -2px #1b1d28, -3px 2px #1b1d28,
            3px -2px #1b1d28, 3px 2px #1b1d28, -2px -3px #1b1d28,
            2px -3px #1b1d28, -2px 3px #1b1d28, 2px 3px #1b1d28;
        }
        /* Optional tiny "shadow" under the outline for depth */
        .drop {
          filter: drop-shadow(0 3px 0 rgba(0, 0, 0, 1));
        }
      `}</style>
    </>
  );
}

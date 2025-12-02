"use client";

import React from "react";
import { jersey } from "@/public/fonts";
import { cn } from "@/lib/utils";
interface PixelTitle {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  text: any;
  className: string;
  color: string;
}

export default function PixelTitle({ text, className, color }: PixelTitle) {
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
            /* 1px ring */ -2px 0 ${color}, 2px 0 ${color},
            0 -2px ${color}, 0 2px ${color}, /* diagonals */ -2px -2px ${color},
            2px -2px ${color}, -2px 2px ${color}, 2px 2px ${color},
            /* 2px ring for chunkier outline */ -4px 0 ${color}, 4px 0 ${color},
            0 -4px ${color}, 0 4px ${color}, -4px -2px ${color},
            -4px 2px ${color}, 4px -2px ${color}, 4px 2px ${color},
            -2px -4px ${color}, 2px -4px ${color}, -2px 4px ${color},
            2px 4px ${color};
        }
        /* Optional tiny "shadow" under the outline for depth */
        .drop {
          filter: drop-shadow(0 6px 0 rgba(27, 29, 40, 1));
        }
      `}</style>
    </>
  );
}

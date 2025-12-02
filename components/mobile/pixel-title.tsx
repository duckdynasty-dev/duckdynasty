"use client";

import React from "react";
import { jersey } from "@/public/fonts";
import { cn } from "@/lib/utils";
interface PixelTitle {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  text: any;
  className: string;
  color: string;
  drop_shadow: string;
}

export default function PixelTitleMobile({
  text,
  className,
  color,
  drop_shadow,
}: PixelTitle) {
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
            /* 1px ring */ -1.3px 0 ${color},
            1.3px 0 ${color}, 0 -1.3px ${color}, 0 1.3px ${color},
            /* diagonals */ -1.3px -1.3px ${color}, 1.3px -1.3px ${color},
            -1.3px 1.3px ${color}, 1.3px 1.3px ${color},
            /* 1.3px ring for chunkier outline */ -1.3px 0 ${color},
            1.3px 0 ${color}, 0 -1.3px ${color}, 0 1.3px ${color},
            -1.3px -1.3px ${color}, -1.3px 1.3px ${color}, 1.3px -1.3px ${color},
            1.3px 1.3px ${color}, -1.3px -1.3px ${color}, 1.3px -1.3px ${color},
            -1.3px 1.3px ${color}, 1.3px 1.3px ${color};
        }
        /* Optional tiny "shadow" under the outline for depth */
        .drop {
          filter: drop-shadow(0 ${drop_shadow} 0 rgba(0, 0, 0, 1));
        }
      `}</style>
    </>
  );
}

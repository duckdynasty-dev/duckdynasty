"use client";

import React from "react";
import { jersey } from "@/public/fonts";
import { cn } from "@/lib/utils";

interface PixelDescriptions {
  text: string | number;
  className: string;
  color: string;
}

export default function PixelDescriptions({
  text,
  className,
  color,
}: PixelDescriptions) {
  return (
    <>
      <h1 className={cn(jersey.className, className, "pixel-outline drop")}>
        {text}
      </h1>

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
            /* 2px ring for chunkier outline */ -2px 0 ${color}, 2px 0 ${color},
            0 -2px ${color}, 0 2px ${color}, -2px -2px ${color},
            -2px 2px ${color}, 2px -2px ${color}, 2px 2px ${color},
            -2px -2px ${color}, 2px -2px ${color}, -2px 2px ${color},
            2px 2px ${color};
        }
      `}</style>
    </>
  );
}

// .pixel-outline {
//         text-shadow:
//           /* 1px ring */ -2px 0 #1b1d28, 2px 0 #1b1d28,
//           0 -2px #1b1d28, 0 2px #1b1d28, /* diagonals */ -2px -2px #1b1d28,
//           2px -2px #1b1d28, -2px 2px #1b1d28, 2px 2px #1b1d28,
//           /* 2px ring for chunkier outline */ -2px 0 #1b1d28, 2px 0 #1b1d28,
//           0 -2px #1b1d28, 0 2px #1b1d28, -2px -2px #1b1d28, -2px 2px #1b1d28,
//           2px -2px #1b1d28, 2px 2px #1b1d28, -2px -2px #1b1d28,
//           2px -2px #1b1d28, -2px 2px #1b1d28, 2px 2px #1b1d28;
//       }

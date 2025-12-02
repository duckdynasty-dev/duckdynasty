import PixelDescriptionsMobile from "@/components/mobile/pixel-description-mobile";
import PixelTitleMobile from "@/components/mobile/pixel-title";
import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import React from "react";
import Image from "next/image";

const WhatIsDuckDynasty = () => {
  return (
    <div
      id="about-section"
      className="flex justify-center items-center px-4 -mt-10 relative z-[3] min-h-[100dvh]"
    >
      <div className="flex flex-col gap-5 items-start justify-center max-w-[400px] relative z-[4]">
        <div className="flex flex-col gap-2 items-start">
          <div className="flex justify-center items-center bg-dark py-1 px-3">
            <h6 className={cn(jersey.className, "ty-title text-accent-01")}>
              What Is Duck Dynasty?
            </h6>
          </div>

          <PixelTitleMobile
            text={"A charming idle game powered by Web3."}
            className={"ty-h3 text-accent-01 py-1"}
            color={"#1B1D28"}
            drop_shadow={"3px"}
          />

          <PixelDescriptionsMobile
            text={
              "Duck Dynasty is a casual browser-based Play-to-Earn game where players hatch collectible Duck NFTs, stake them to earn tokens, and upgrade their Nest to maximize rewards — all on the SUI Network."
            }
            className={"text-accent-01 ty-title py-1"}
            color={"#1B1D28"}
          />

          <a
            target="_blank"
            href="https://duck-dynasty.gitbook.io/duck-dynasty-quack-to-earn"
          >
            <Image
              src="/assets/landing-page/about/read-gitbook.png"
              alt="Duck Dynasty"
              height={62}
              width={177}
              className="w-full"
            />
          </a>
        </div>

        <Image
          src="/assets/landing-page/about/image-1.png"
          alt="Duck Dynasty placeholder"
          height={500}
          width={500}
          className="w-full"
          unoptimized
        />
      </div>
    </div>
  );
};

export default WhatIsDuckDynasty;

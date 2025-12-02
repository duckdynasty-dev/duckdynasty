"use client";
import React from "react";
import Image from "next/image";
import PixelTitle from "@/components/pixel-title";
import PixelDescriptions from "@/components/pixel-description";
import { motion } from "framer-motion";
import NineSlicePanel from "@/components/nine-slice-panel";

const ReadyToHatch = () => {
  return (
    <div className="flex justify-center items-center lg:p-16 relative">
      <NineSlicePanel
        className="min-h-[484px] relative flex flex-col lg:flex-row items-start lg:items-center gap-8 max-w-[1200px] rounded-lg shadow-2xl"
        corners={{
          bg1Image: "/hud/dark-brown/br1.png",
          bg3Image: "/hud/dark-brown/br3.png",
          bg7Image: "/hud/dark-brown/br7.png",
          bg9Image: "/hud/dark-brown/br9.png",
        }}
        edges={{
          bg2Image: "/hud/dark-brown/br2.png",
          bg4Image: "/hud/dark-brown/br4.png",
          bg6Image: "/hud/dark-brown/br6.png",
          bg8Image: "/hud/dark-brown/br8.png",
        }}
        bg5Image={"/hud/dark-brown/br5.png"}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          transition={{ delay: 0.2, duration: 0.3, type: "ease-in" }}
          whileInView={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-12 items-start justify-start grow w-full p-16 overflow-hidden"
        >
          <Image
            src={"/assets/landing-page/hatch/first-hatch.png"}
            alt={"hatch"}
            height={512}
            width={512}
            unoptimized
            className="w-full max-w-[410px] absolute right-0 bottom-0"
          />
          <div className="flex flex-col gap-4 items-start relative z-[2]">
            <PixelTitle
              text={"Ready to Hatch <br/> Your First Duck?"}
              className="text-accent-01 ty-h3 md:ty-h1 lg:text-[128px] lg:leading-[102.4px]"
              color={"#1b1d28"}
            />
            <PixelDescriptions
              text={"Connect your wallet and start earning SHT in minutes."}
              className={"text-accent-01 text-[32px] leading-[80%] font-normal"}
              color={"#1b1d28"}
            />
          </div>

          <a href="/game" className="relative z-[2]">
            <Image
              src={"/assets/landing-page/hero-section/play-now.png"}
              alt={"duck"}
              height={85.936}
              width={148}
              unoptimized
              draggable={false}
              className="w-full max-w-[148px]"
            />
          </a>
        </motion.div>
      </NineSlicePanel>
    </div>
  );
};

export default ReadyToHatch;

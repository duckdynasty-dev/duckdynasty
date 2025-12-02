"use client";
import PixelTitle from "@/components/pixel-title";
import React from "react";
import Image from "next/image";
import PixelDescriptions from "@/components/pixel-description";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
const NineSlicePanel = dynamic(() => import("@/components/nine-slice-panel"), {
  ssr: false,
});

const TheGamePlayLoop = () => {
  const gameplay = [
    {
      name: "Hatch",
      descriptions: "Duck NFTs from randomized Egg Packs (Common to Golden)",
      image: "/assets/landing-page/gameplay-loop/hatch.png",
    },
    {
      name: "Nest",
      descriptions: "up to 5 Ducks to earn Sweet Hatch Tonic (SHT)",
      image: "/assets/landing-page/gameplay-loop/nest.png",
    },
    {
      name: "Harvest",
      descriptions: "based on each Duck’s rarity and luck stat",
      image: "/assets/landing-page/gameplay-loop/harvest.png",
    },
    {
      name: "Reinvest",
      descriptions: "your SHT to hatch rarer Ducks or upgrade your Nest",
      image: "/assets/landing-page/gameplay-loop/reinvest.png",
    },
  ];

  const smoothEase = [0.25, 0.1, 0.25, 1];
  const step = 0.05; // timing gap between items

  return (
    <div className="flex justify-center items-center py-16">
      <div className="flex flex-col gap-12 items-start lg:items-center justify-center md:px-16 max-w-[1400px]">
        {/* 1️⃣ Title */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.35,
            ease: smoothEase,
          }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex justify-center items-center"
        >
          <PixelTitle
            text="The Gameplay Loop"
            className="text-accent-01 font-normal leading-[80%] ty-h3 md:ty-h1 lg:text-[128px] px-4"
            color={"#1b1d28"}
          />
        </motion.div>

        {/* 2️⃣ Sequential Cards */}
        <div className="flex flex-wrap items-center justify-start lg:justify-center gap-8 lg:px-0 px-4">
          {gameplay.map((data, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.5 + step * index, // each one triggers right after the previous
                duration: 0.35,
                ease: smoothEase,
              }}
              viewport={{ once: true, amount: 0.3 }}
              className="flex flex-col gap-2 items-start justify-start lg:max-w-[276px]"
            >
              <Image
                src={data.image}
                alt={data.name}
                height={128}
                width={128}
                unoptimized
              />
              <PixelTitle
                text={data.name}
                className="text-accent-01 ty-h1"
                color={"#1b1d28"}
              />
              <PixelDescriptions
                text={data.descriptions}
                className="ty-h5 text-accent-01"
                color={"#1b1d28"}
              />
            </motion.div>
          ))}
        </div>

        {/* 3️⃣ Token Section (appears after all cards) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.4, // comes right after last card
            duration: 0.35,
            ease: smoothEase,
          }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex justify-center items-center grow w-full"
        >
          <NineSlicePanel
            className="min-h-[385px] relative flex flex-col lg:flex-row items-start lg:items-center gap-8 pt-8 lg:py-0"
            corners={{
              bg1Image: "/hud/dark-blue/b1.png",
              bg3Image: "/hud/dark-blue/b3.png",
              bg7Image: "/hud/dark-blue/b7.png",
              bg9Image: "/hud/dark-blue/b9.png",
            }}
            edges={{
              bg2Image: "/hud/dark-blue/b2.png",
              bg4Image: "/hud/dark-blue/b4.png",
              bg6Image: "/hud/dark-blue/b6.png",
              bg8Image: "/hud/dark-blue/b8.png",
            }}
            bg5Image={"/hud/dark-blue/b5.png"}
          >
            <div className="order-2 lg:order-1">
              <Image
                src="/assets/landing-page/gameplay-loop/sht-token.png"
                alt="sht"
                height={375}
                width={375}
                unoptimized
                className="relative"
              />
            </div>

            <div className="flex flex-col gap-2 max-w-[552px] lg:px-0 px-[2rem] lg:-ml-[2rem] lg:mr-[2rem] order-1 lg:order-2">
              <PixelTitle
                text="Sweet Hatch Tonic (SHT)"
                className="text-accent-01 ty-h1"
                color={"#1b1d28"}
              />
              <PixelDescriptions
                text="is the in-game utility token — used to mint Ducks, upgrade Nests, and more. All SHT used is permanently burned."
                className="ty-h5 text-accent-01"
                color={"#1b1d28"}
              />
            </div>
          </NineSlicePanel>
        </motion.div>
      </div>
    </div>
  );
};

export default TheGamePlayLoop;

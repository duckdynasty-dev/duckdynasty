"use client";
import PixelTitle from "@/components/pixel-title";
import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import React from "react";
import Image from "next/image";
import PixelRarities from "@/components/pixel-rarities";
import { motion } from "framer-motion";
import NineSlicePanel from "@/components/nine-slice-panel";

const RaritiesAndRewards = () => {
  const duck_rarities = [
    {
      name: "common",
      card_image: "/assets/landing-page/duck-rarities/common.png",
      luck: "40%",
      harvest_time: "4 hrs",
      multiplier: "x1",

      corners: {
        bg1Image: "/hud/brown/bg1.png",
        bg3Image: "/hud/brown/bg3.png",
        bg7Image: "/hud/brown/bg7.png",
        bg9Image: "/hud/brown/bg9.png",
      },

      edges: {
        bg2Image: "/hud/brown/bg2.png",
        bg8Image: "/hud/brown/bg8.png",
        bg4Image: "/hud/brown/bg4.png",
        bg6Image: "/hud/brown/bg6.png",
      },

      bg5Image: "/hud/brown/bg5.png",
    },
    {
      name: "queen",
      card_image: "/assets/landing-page/duck-rarities/queen.png",
      luck: "50%",
      harvest_time: "4 hrs",
      multiplier: "x3",

      corners: {
        bg1Image: "/hud/violet/v1.png",
        bg3Image: "/hud/violet/v3.png",
        bg7Image: "/hud/violet/v7.png",
        bg9Image: "/hud/violet/v9.png",
      },

      edges: {
        bg2Image: "/hud/violet/v2.png",
        bg8Image: "/hud/violet/v8.png",
        bg4Image: "/hud/violet/v4.png",
        bg6Image: "/hud/violet/v6.png",
      },

      bg5Image: "/hud/violet/v5.png",
    },
    {
      name: "king",
      card_image: "/assets/landing-page/duck-rarities/king.png",
      luck: "60%",
      harvest_time: "4 hrs",
      multiplier: "x5",

      corners: {
        bg1Image: "/hud/pink/p1.png",
        bg3Image: "/hud/pink/p3.png",
        bg7Image: "/hud/pink/p7.png",
        bg9Image: "/hud/pink/p9.png",
      },

      edges: {
        bg2Image: "/hud/pink/p2.png",
        bg8Image: "/hud/pink/p8.png",
        bg4Image: "/hud/pink/p4.png",
        bg6Image: "/hud/pink/p6.png",
      },

      bg5Image: "/hud/pink/p5.png",
    },
    {
      name: "golden",
      card_image: "/assets/landing-page/duck-rarities/golden.png",
      luck: "85%",
      harvest_time: "4 hrs",
      multiplier: "x7",

      corners: {
        bg1Image: "/hud/yellow/y1.png",
        bg3Image: "/hud/yellow/y3.png",
        bg7Image: "/hud/yellow/y7.png",
        bg9Image: "/hud/yellow/y9.png",
      },

      edges: {
        bg2Image: "/hud/yellow/y2.png",
        bg8Image: "/hud/yellow/y8.png",
        bg4Image: "/hud/yellow/y4.png",
        bg6Image: "/hud/yellow/y6.png",
      },

      bg5Image: "/hud/yellow/y5.png",
    },
  ];

  return (
    <div className="flex justify-center items-center py-16">
      <div className="flex flex-col gap-12 items-center justify-center max-w-[1440px] px-12">
        <div className="flex flex-col gap-4 items-center justify-center max-w-[596px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.1, duration: 0.3, type: "ease-in" }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex justify-center items-center"
          >
            <h6
              className={cn(
                jersey.className,
                "ty-h6 text-accent-01 flex justify-center items-center bg-dark px-4 py-1"
              )}
            >
              Duck Rarities & Rewards
            </h6>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.3, duration: 0.3, type: "ease-in" }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex justify-center items-center"
          >
            <PixelTitle
              text={"The rarer your Duck, <br/> the sweeter your rewards."}
              className={"ty-h1 text-accent-01 text-center leading-[48.832px]"}
              color={"#1b1d28"}
            />
          </motion.div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 w-full">
          {duck_rarities.map((data, index) => {
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                transition={{
                  delay: index * 0.2,
                  duration: 0.3,
                  type: "ease-in",
                }}
                whileInView={{ opacity: 1, y: 0 }}
                className="flex flex-col justify-center items-center"
              >
                <Image
                  src={data.card_image}
                  alt={data.name}
                  height={358.4}
                  width={256}
                  className="w-full max-w-[256px] z-[10]"
                  unoptimized
                />

                <NineSlicePanel
                  corners={{
                    bg1Image: data.corners.bg1Image,
                    bg3Image: data.corners.bg3Image,
                    bg7Image: data.corners.bg7Image,
                    bg9Image: data.corners.bg9Image,
                  }}
                  edges={{
                    bg2Image: data.edges.bg2Image,
                    bg8Image: data.edges.bg8Image,
                    bg4Image: data.edges.bg4Image,
                    bg6Image: data.edges.bg6Image,
                  }}
                  className="min-w-[320px] -mt-[2rem] min-h-[180px]"
                  bg5Image={data.bg5Image}
                >
                  <div className="flex flex-col gap-2 items-start px-6 w-full min-w-[320px]  pt-[1rem]">
                    {/* Luck */}
                    <div className="flex flex-row justify-between items-center w-full">
                      <div className="flex items-center gap-2">
                        <Image
                          src={"/assets/landing-page/duck-rarities/luck.png"}
                          alt={"luck"}
                          height={24}
                          width={24}
                          className="aspect-square w-full max-w-[24px]"
                        />
                        <p className={cn(jersey.className, "ty-h5 text-dark")}>
                          Luck
                        </p>
                      </div>
                      <PixelRarities
                        text={data.luck}
                        className={
                          "text-[32px] font-normal leading-[25.6px] text-white"
                        }
                      />
                    </div>
                    {/* Harvest Time */}
                    <div className="flex flex-row justify-between items-center w-full">
                      <div className="flex items-center gap-2">
                        <Image
                          src={"/assets/landing-page/duck-rarities/clock.png"}
                          alt={"luck"}
                          height={24}
                          width={24}
                          className="aspect-square w-full max-w-[24px]"
                        />
                        <p
                          className={cn(
                            jersey.className,
                            "ty-h5 text-dark whitespace-nowrap"
                          )}
                        >
                          Harvest Time
                        </p>
                      </div>
                      <PixelRarities
                        text={data.harvest_time}
                        className={
                          "text-[32px] font-normal leading-[25.6px] text-white"
                        }
                      />
                    </div>
                    {/* Multiplier */}
                    <div className="flex flex-row justify-between items-center w-full">
                      <div className="flex items-center gap-2">
                        <Image
                          src={
                            "/assets/landing-page/duck-rarities/multiplier.png"
                          }
                          alt={"luck"}
                          height={24}
                          width={24}
                          className="aspect-square w-full max-w-[24px]"
                        />
                        <p className={cn(jersey.className, "ty-h5 text-dark")}>
                          Multiplier
                        </p>
                      </div>
                      <PixelRarities
                        text={data.multiplier}
                        className={
                          "text-[32px] font-normal leading-[25.6px] text-white"
                        }
                      />
                    </div>
                  </div>
                </NineSlicePanel>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RaritiesAndRewards;

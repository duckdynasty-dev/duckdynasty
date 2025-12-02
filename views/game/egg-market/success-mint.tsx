/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-expressions */
"use client";

import { usePayNow } from "@/lib/store/pay-now";
import React, { useEffect } from "react";
import AnimatedWebP from "@/components/game/animated-webp";
import PixelTitle from "@/components/pixel-title";
import PixelDescriptions from "@/components/pixel-description";
import Image from "next/image";
// import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { truncateAddress } from "@/lib/utils";
import useSounds from "@/hooks/useSounds";

interface FetchDucks {
  newlyMintedDucks: any;
}

const SuccessMint = ({ newlyMintedDucks }: FetchDucks) => {
  const {
    isPayNow,
    rarity,
    isPlaying,
    setIsPlaying,
    setIsSuccess,
    isSuccess,
    reset,
  } = usePayNow((store) => store);
  const { congratsFx, hover, btnClick } = useSounds();

  // const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  // function handleTheNest() {
  //   router.push("/game/the-nest");
  //   reset();
  // }

  // Auto-stop after 3.5s
  useEffect(() => {
    if (isPlaying) {
      const timer = setTimeout(() => {
        setIsPlaying(false);
        setIsSuccess(true);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [isPlaying, setIsPlaying, setIsSuccess]);

  useEffect(() => {
    if (isSuccess) {
      congratsFx();
    }
  }, [isSuccess]);

  // No overlay at all when not paying
  if (!isPayNow) return null;

  // Animations (respect reduced motion)
  const overlayAnim = prefersReducedMotion
    ? { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 1 } }
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      };

  const dialogAnim = prefersReducedMotion
    ? { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 1 } }
    : {
        initial: { opacity: 0, scale: 0.96, y: 8 },
        animate: {
          opacity: 1,
          scale: 1,
          y: 0,
          transition: {
            type: "spring",
            stiffness: 420,
            damping: 24,
            mass: 0.6,
          },
        },
        exit: {
          opacity: 0,
          scale: 0.98,
          y: 6,
          transition: { duration: 0.18, ease: [0.4, 0, 0.2, 1] },
        },
      };

  return (
    <AnimatePresence mode="wait">
      {/* Backdrop */}
      <motion.div
        key="mint-backdrop"
        {...overlayAnim}
        transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
        className="fixed inset-0 z-[9999] bg-black/50 backdrop-blur-[2px]"
      />

      {/* Centered dialog container */}
      <motion.div
        key="mint-dialog"
        {...dialogAnim}
        className="fixed inset-0 z-[10000] flex items-center justify-center p-4"
      >
        <div className="flex flex-col gap-8 justify-center items-center relative w-full">
          {!isSuccess && rarity !== null ? (
            <>
              {!isPlaying && (
                <>
                  <PixelTitle
                    text={"You have successfully bought Egg Packs!"}
                    className={
                      "text-accent-01 ty-h2 absolute top-[5rem] md:top-[12rem] text-center"
                    }
                    color={"#1b1d28"}
                  />
                  <PixelTitle
                    text={newlyMintedDucks.length}
                    className={
                      "text-accent-01 ty-h2 absolute bottom-[11rem] md:bottom-[13rem] z-[2] ml-8 text-center"
                    }
                    color={"#1b1d28"}
                  />
                </>
              )}

              {rarity === "rare" && (
                <AnimatedWebP
                  posterSrc="/assets/game/egg-market/rare-egg-pack.png"
                  animSrc="/webp/rare-nft.webp"
                  alt="Cool animation"
                  posterWidth={244}
                  posterHeight={244}
                  animWidth={800}
                  animHeight={800}
                  trigger="click"
                  restartOnPlay
                  className="rounded-lg flex justify-center items-center relative"
                  classNameImageStatic="absolute top-[57%] left-[53.6%] transform -translate-x-[53.6%] -translate-y-[57%]"
                  classNameWebp="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                />
              )}

              {rarity === "basic" && (
                <AnimatedWebP
                  posterSrc="/assets/game/egg-market/basic-egg-pack-portrait.png"
                  animSrc="/webp/common.webp"
                  alt="Cool animation"
                  posterWidth={244}
                  posterHeight={244}
                  animWidth={800}
                  animHeight={800}
                  trigger="click"
                  restartOnPlay
                  className="rounded-lg flex justify-center items-center relative"
                  classNameImageStatic="absolute top-[57%] left-[53.6%] transform -translate-x-[53.6%] -translate-y-[57%]"
                  classNameWebp="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                />
              )}

              {rarity === "golden" && (
                <AnimatedWebP
                  posterSrc="/assets/game/egg-market/golden-egg-pack-portrait.png"
                  animSrc="/webp/golden.webp"
                  alt="Cool animation"
                  posterWidth={244}
                  posterHeight={244}
                  animWidth={800}
                  animHeight={800}
                  trigger="click"
                  restartOnPlay
                  className="rounded-lg flex justify-center items-center relative"
                  classNameImageStatic="absolute top-[57%] left-[53.6%] transform -translate-x-[53.6%] -translate-y-[57%]"
                  classNameWebp="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                />
              )}
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-col gap-1 md:gap-8 items-center justify-center"
            >
              <PixelTitle
                text={`You have successfully hatched ${newlyMintedDucks.length} ${rarity} Egg Packs!`}
                className={"text-accent-01 ty-h4 md:ty-h2 text-center"}
                color={"#1b1d28"}
              />
              {/* New Ducks Modal */}
              {newlyMintedDucks.length > 0 && (
                <div className="flex flex-wrap items-center justify-center gap-8 max-w-[1200px] grow w-full py-8  min-h-[350px] max-h-[350px] md:min-h-[500px] md:max-h-[500px] overflow-y-auto pixel-scroll faded-corners">
                  {newlyMintedDucks.map((duck: any) => {
                    const duckData = duck.data?.content?.fields;
                    const rarityName = duckData?.rarity_name;
                    const rarityNameLower = rarityName?.toLowerCase();

                    return (
                      <div
                        key={duck.data?.objectId}
                        className={
                          "flex flex-col items-center justify-center gap-4 "
                        }
                      >
                        <div className="flex items-center justify-center p-2 border-2 border-accent-01 bg-dark shadow-[0_4px_0_0_#1B1D28] min-w-[100px] md:min-w-[196px]">
                          <PixelDescriptions
                            text={rarityName}
                            className={"text-accent-01 ty-title md:ty-h4"}
                            color={"#1b1d28"}
                          />
                        </div>
                        <div className="flex justify-center items-center relative">
                          <Image
                            src={
                              // duckData?.image_url ||
                              (() => {
                                if (rarityNameLower === "golden")
                                  return "/cards/golden.png";
                                else if (rarityNameLower === "king")
                                  return "/cards/king.png";
                                else if (rarityNameLower === "queen")
                                  return "/cards/queen.png";
                                else return "/cards/common.png";
                              })()
                            }
                            alt={
                              // duckData?.image_url ||
                              (() => {
                                if (rarityNameLower === "golden")
                                  return "/cards/golden.png";
                                else if (rarityNameLower === "king")
                                  return "/cards/king.png";
                                else if (rarityNameLower === "queen")
                                  return "/cards/queen.png";
                                else return "/cards/common.png";
                              })()
                            }
                            height={358.4}
                            width={256}
                            className="w-full max-w-[150px] md:max-w-[256px]"
                            onError={(e) => {
                              // Fallback to local images if Walrus URL fails
                              const localImage = (() => {
                                if (rarityNameLower === "golden")
                                  return "/cards/golden.png";
                                else if (rarityNameLower === "king")
                                  return "/cards/king.png";
                                else if (rarityNameLower === "queen")
                                  return "/cards/queen.png";
                                else return "/cards/common.png";
                              })();

                              // Try local image first
                              if (
                                e.currentTarget.src !==
                                window.location.origin + localImage
                              ) {
                                e.currentTarget.src = localImage;
                              } else {
                                // Final fallback to emoji if local images also fail
                                e.currentTarget.style.display = "none";
                                const fallback = document.createElement("div");
                                fallback.className =
                                  "w-full h-40 flex items-center justify-center text-5xl bg-white/10 rounded-lg";

                                e.currentTarget.parentNode?.appendChild(
                                  fallback
                                );
                              }
                            }}
                          />
                          <h1 className="absolute -bottom-[0.4rem] md:bottom-[0.4rem]">
                            <PixelDescriptions
                              text={truncateAddress(duck.data?.objectId)}
                              className={"text-white ty-h6 md:ty-h4"}
                              // color={"#44399f"}
                              color={(() => {
                                if (rarityNameLower === "golden")
                                  return "#ea8c03";
                                else if (rarityNameLower === "king")
                                  return "#5b131e";
                                else if (rarityNameLower === "queen")
                                  return "#44399f";
                                else return "#60482b";
                              })()}
                            />
                          </h1>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-4">
                <motion.button
                  onMouseEnter={hover}
                  onMouseDown={btnClick}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={reset}
                  className="md:py-4 md:px-8"
                >
                  <PixelTitle
                    text={"Buy more packs"}
                    className={"text-accent-01 ty-h5 md:ty-h3"}
                    color={"#1b1d28"}
                  />
                </motion.button>

                {/* <motion.button
                  onMouseEnter={hover}
                  onMouseDown={btnClick}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  // onClick={handleTheNest}
                  disabled
                  className="hover:opacity-50 ease-out duration-200"
                >
                  <Image
                    src={"/assets/game/egg-market/go-the-nest.png"}
                    alt={"continue"}
                    height={79}
                    width={263}
                    unoptimized
                    className="w-full max-w-[150px] md:max-w-[263px]"
                  />
                </motion.button> */}
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SuccessMint;

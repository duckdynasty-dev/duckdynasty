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
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { truncateAddress } from "@/lib/utils";

interface FetchDucks {
  newlyMintedDucks: any;
}

const SuccessMint = ({ newlyMintedDucks }: FetchDucks) => {
  const {
    isPayNow,
    rarity,
    amount,
    isPlaying,
    setIsPlaying,
    setIsSuccess,
    isSuccess,
    reset,
  } = usePayNow((store) => store);

  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  function handleTheNest() {
    router.push("/game/the-nest");
    reset();
  }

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
                    className={"text-accent-01 ty-h2 absolute top-[12rem]"}
                    color={"#1b1d28"}
                  />
                  <PixelTitle
                    text={amount}
                    className={
                      "text-accent-01 ty-h2 absolute bottom-[13rem] z-[2] ml-8"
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
              className="flex flex-col gap-8 items-center justify-center"
            >
              <PixelTitle
                text={`You have successfully hatched ${amount} ${rarity} Egg Packs!`}
                className={"text-accent-01 ty-h2"}
                color={"#1b1d28"}
              />
              {/* New Ducks Modal */}
              {newlyMintedDucks.length > 0 && (
                <div className="flex flex-wrap items-center justify-center gap-8 max-w-[1200px] grow w-full">
                  {newlyMintedDucks.map((duck: any) => {
                    const duckData = duck.data?.content?.fields;
                    const rarityName = duckData?.rarity;

                    return (
                      <div
                        key={duck.data?.objectId}
                        className={
                          "flex flex-col items-center justify-center gap-4"
                        }
                      >
                        <div className="flex items-center justify-center p-2 border-2 border-accent-01 bg-dark shadow-[0_4px_0_0_#1B1D28] min-w-[196px]">
                          <PixelDescriptions
                            text={rarityName}
                            className={"text-accent-01 ty-h4"}
                            color={"#1b1d28"}
                          />
                        </div>
                        <div className="flex justify-center items-center relative">
                          <Image
                            src={
                              // duckData?.image_url ||
                              (() => {
                                if (rarityName === "golden")
                                  return "/cards/golden.png";
                                else if (rarityName === "king")
                                  return "/cards/king.png";
                                else if (rarityName === "queen")
                                  return "/cards/queen.png";
                                else return "/cards/common.png";
                              })()
                            }
                            alt={
                              // duckData?.image_url ||
                              (() => {
                                if (rarityName === "golden")
                                  return "/cards/golden.png";
                                else if (rarityName === "king")
                                  return "/cards/king.png";
                                else if (rarityName === "queen")
                                  return "/cards/queen.png";
                                else return "/cards/common.png";
                              })()
                            }
                            height={358.4}
                            width={256}
                            onError={(e) => {
                              // Fallback to local images if Walrus URL fails
                              const localImage = (() => {
                                if (rarityName === "golden")
                                  return "/cards/golden.png";
                                else if (rarityName === "king")
                                  return "/cards/king.png";
                                else if (rarityName === "queen")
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
                          <h1 className="absolute bottom-[0.4rem]">
                            <PixelDescriptions
                              text={truncateAddress(duck.data?.objectId)}
                              className={"text-white ty-h4"}
                              color={"#44399f"}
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
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={reset}
                  className="py-4 px-8"
                >
                  <PixelTitle
                    text={"Buy more packs"}
                    className={"text-accent-01 ty-h3"}
                    color={"#1b1d28"}
                  />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleTheNest}
                  className="hover:opacity-50 ease-out duration-200"
                >
                  <Image
                    src={"/assets/game/egg-market/go-the-nest.png"}
                    alt={"continue"}
                    height={79}
                    width={263}
                  />
                </motion.button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SuccessMint;

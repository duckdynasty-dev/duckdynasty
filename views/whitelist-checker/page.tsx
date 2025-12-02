"use client";
import NineSlicePanel from "@/components/game/nine-slice-panel";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import PixelTitle from "@/components/pixel-title";
import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import { motion, AnimatePresence } from "framer-motion";
import useSounds from "@/hooks/useSounds";

const WhitelistCheckerSection = () => {
  const [wallet, setWallet] = useState("");
  const [isSuccess, setIsSuccess] = useState<boolean | null>(null);
  const [shake, setShake] = useState(false);

  const { hover, btnClick, congratsFx } = useSounds();

  const whitelistAddresses = [
    "0x34ff0d8fa59ff66b6ccede4050dbe0f29c4d259541814fbe0c249e58119080d8",
  ];

  // RESET WHEN INPUT CLEARED
  useEffect(() => {
    if (wallet.trim() === "") {
      setIsSuccess(null);
      setShake(false);
    }
  }, [wallet]);

  // CHECK FUNCTION
  const checkWhitelist = () => {
    if (!wallet) return;

    const normalized = wallet.trim().toLowerCase();
    const isListed = whitelistAddresses.includes(normalized);

    setIsSuccess(isListed);

    // 🔊 PLAY SUCCESS SOUND
    if (isListed) {
      congratsFx(); // <-- added here
    }

    // If failed → trigger shake animation
    if (!isListed) {
      setShake(true);
      setTimeout(() => setShake(false), 500); // remove class after animation
    }
  };

  // TEXT STATES
  const title =
    isSuccess === null
      ? "Are you whitelisted tho?"
      : isSuccess
      ? "You are whitelisted!"
      : "You are not whitelisted :(";

  const subtitle =
    isSuccess === null
      ? "Enter the wallet to check if you are whitelisted."
      : isSuccess
      ? "Congrats, you are in!"
      : "Try another wallet.";

  return (
    <div className="flex justify-center items-center bg-[url('/assets/whitelist/bg-whitelist.png')] min-h-[100dvh] relative pt-[98px] bg-no-repeat bg-cover">
      <div className="flex items-center justify-center max-w-[596px] relative">
        {/* PANEL WITH SHAKE IF FAILED */}
        <motion.div
          animate={shake ? { x: [-6, 6, -6, 4, -4, 0] } : {}}
          transition={{ duration: 0.4 }}
        >
          <NineSlicePanel
            corners={{
              bg1Image: "/hud/referral/bg1-ref.png",
              bg3Image: "/hud/referral/bg3-ref.png",
              bg7Image: "/hud/referral/bg7-ref.png",
              bg9Image: "/hud/referral/bg9-ref.png",
            }}
            edges={{
              bg2Image: "/hud/referral/bg2-ref.png",
              bg8Image: "/hud/referral/bg8-ref.png",
              bg4Image: "/hud/referral/bg4-ref.png",
              bg6Image: "/hud/referral/bg6-ref.png",
            }}
            className="min-w-[596px] min-h-[340px] relative px-16"
            bg5Image={"/hud/referral/bg5-ref.png"}
          >
            <div className="flex flex-col items-center justify-center gap-4 mt-16">
              {/* TITLES */}
              <div className="flex flex-col items-center justify-center">
                <PixelTitle
                  text={title}
                  className={cn("ty-h1 leading-[120%] text-accent-01")}
                  color={"#1B1D28"}
                />
                <h2
                  className={cn(
                    jersey.className,
                    "text-dark text-[25px] font-normal leading-[100%]"
                  )}
                >
                  {subtitle}
                </h2>
              </div>

              {/* INPUT */}
              <input
                type="text"
                value={wallet}
                onChange={(e) => setWallet(e.target.value)}
                className="border-2 border-[#515151] bg-[#1B1D28] shadow-[0_4px_0_0_#D7D7D7] w-full outline-none text-center text-white p-2"
              />

              {/* BUTTON */}
              <button
                onMouseEnter={hover}
                onMouseDown={btnClick}
                onClick={checkWhitelist}
                className="z-[99] inline-flex items-center justify-center hover:opacity-80 ease-out duration-300 cursor-pointer"
              >
                <Image
                  src="/assets/whitelist/btn-submit.png"
                  alt="whitelist"
                  height={56}
                  width={300}
                />
              </button>
            </div>
          </NineSlicePanel>
        </motion.div>

        {/* TOP ICON WITH FADE + SHAKE ON FAIL */}
        <motion.div
          className="absolute -top-[6rem] z-[999]"
          animate={shake ? { x: [-6, 6, -6, 4, -4, 0] } : {}}
          transition={{ duration: 0.4 }}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={isSuccess ? "success" : "default"}
              src={
                isSuccess
                  ? "/assets/whitelist/image-2.png"
                  : "/assets/whitelist/image-1.png"
              }
              className="h-[176px] w-[176px]"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            />
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default WhitelistCheckerSection;

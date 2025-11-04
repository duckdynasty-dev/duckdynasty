/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import PixelTitle from "@/components/pixel-title";
import { cn, formatCountdown } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import MintProgress from "@/components/game/mint-progress";
import PayNow from "./pay-now";
import { usePayNow } from "@/lib/store/pay-now";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { useCurrentAccount } from "@mysten/dapp-kit";
import {
  useIsWhitelisted,
  useLaunchEventStatus,
  usePackPrices,
  useTotalDucksMinted,
  useUserWhitelistPurchases,
} from "@/lib/hooks/useContractQuery";
import { useIncrementStore } from "@/lib/store/increment-store";
import TokenDetailsCard from "@/components/game/token-details-card";
import { GENESIS_BATCH, NFT_SUPPLY } from "@/constants/contracts";
import NineSlicePanelV2 from "@/components/game/nine-slice-panel-v2";
import PixelDescriptions from "@/components/pixel-description";

const NoWallet = dynamic(() => import("@/components/game/no-wallet"), {
  loading: () => <p>Loading...</p>,
});

type RarityType = "basic" | "rare" | "golden" | null;

const EggMarketSection = () => {
  // 🟡 Each card will track its own +1 animations
  const { data: launchStatus } = useLaunchEventStatus();
  const { data: totalMinted } = useTotalDucksMinted();
  const { data: userPurchases } = useUserWhitelistPurchases();
  const { data: isWhitelisted } = useIsWhitelisted();
  const userPurchaseCount = userPurchases || 0;

  const {
    isShowBuy,
    setIsShowBuy,
    setAmount,
    reset,
    setRarity,
    rarity,
    amount,
  } = usePayNow((store) => store);

  const account = useCurrentAccount();
  const isConnected = !!account;
  const { plusOneMap, handleIncrement: increment } = useIncrementStore();

  const { data: pricesData } = usePackPrices();

  const egg_market = [
    {
      name: "BASIC EGG PACK",
      tiers: "basic",
      static_image: "/assets/game/egg-market/basic-egg-pack.png",
      image: "/webp/static/common-reflect.webp",
      hoverImage: "/webp/hover/common-hover.webp",
      height: 446.255,
      width: 317.337,
      static_height: 446.255,
      static_width: 317.337,
      sht: pricesData?.basicShtCost
        ? Number(pricesData.basicShtCost) / 1e9
        : 7000,
      sui: pricesData?.basicSuiCost ? Number(pricesData.basicSuiCost) / 1e9 : 3,
    },
    {
      name: "RARE EGG PACK",
      tiers: "rare",
      static_image: "/assets/game/egg-market/rare-egg-pack.png",
      image: "/webp/static/rare-reflect.webp",
      hoverImage: "/webp/hover/rare-hover.webp",
      height: 512,
      width: 364.089,
      static_height: 512,
      static_width: 364.089,
      sht: pricesData?.rareShtCost
        ? Number(pricesData.rareShtCost) / 1e9
        : 15000,
      sui: pricesData?.rareSuiCost ? Number(pricesData.rareSuiCost) / 1e9 : 8,
    },
    {
      name: "GOLDEN EGG PACK",
      tiers: "golden",
      static_image: "/assets/game/egg-market/golden-egg-pack.png",
      image: "/webp/static/golden-reflect.webp",
      hoverImage: "/webp/hover/golden-hover.webp",
      height: 466,
      width: 332,
      static_height: 512,
      static_width: 364.089,
      sht: pricesData?.goldenShtCost
        ? Number(pricesData.goldenShtCost) / 1e9
        : 25000,
      sui: pricesData?.goldenSuiCost
        ? Number(pricesData.goldenSuiCost) / 1e9
        : 15,
    },
  ];

  const handleIncrement = (tiers: string) => {
    if (!isShowBuy) return;

    // ✅ Only trigger increment + animation for the selected rarity
    if (rarity && tiers === rarity) {
      increment(tiers);
      if (amount < 20) setAmount(amount + 1);
    }
  };

  const isWhitelistPhase = launchStatus?.isWhitelistPhase;

  const [timeRemaining, setTimeRemaining] = useState(0);

  useEffect(() => {
    if (launchStatus?.whitelistEndTime) {
      const updateTimer = () => {
        const now = Date.now();
        const remaining = Math.max(0, launchStatus.whitelistEndTime - now);
        setTimeRemaining(remaining);
      };

      // Update immediately
      updateTimer();

      // Then update every second
      const interval = setInterval(updateTimer, 1000);

      return () => clearInterval(interval);
    }
  }, [launchStatus?.whitelistEndTime]);

  const whitelistSold = launchStatus?.whitelistPacksSold;
  // const totalRemaining = launchStatus?.totalPacksRemaining;

  // const totalProgress =
  //   ((LAUNCH_EVENT.TOTAL_SUPPLY - (totalRemaining ?? 0)) /
  //     LAUNCH_EVENT.TOTAL_SUPPLY) *
  //   100;
  // const whitelistProgress =
  //   ((whitelistSold ?? 0) / LAUNCH_EVENT.WHITELIST_ALLOCATION) * 100;

  if (!isConnected) return <NoWallet />;

  return (
    <div className="flex justify-center items-end bg-[url('/assets/game/background/store-bg.webp')] bg-bottom bg-no-repeat bg-cover min-h-[100dvh] overflow-hidden relative">
      {/* <ReferralSection /> */}
      {isShowBuy && (
        <div className="fixed top-0 left-0 h-full w-full bg-[#000000] opacity-50"></div>
      )}
      {/* Background images */}
      <Image
        src={"/assets/game/background/bg-back-nest.png"}
        alt={"front-nest"}
        height={500}
        width={1480}
        className="absolute bottom-[4rem] z-[1] brightness-110 max-w-[1600px] flex w-full"
        unoptimized
      />
      <Image
        src={"/assets/game/background/bg-front-nest.png"}
        alt={"front-nest"}
        height={500}
        width={1480}
        className="absolute bottom-[4rem] z-[9] brightness-110 max-w-[1600px] flex w-full pointer-events-none"
        unoptimized
      />
      <div className="flex flex-col items-center justify-end relative w-full max-w-[1312px]">
        {/* Close button when success modal is active */}
        {isShowBuy && (
          <button
            onClick={() => {
              reset();
              setIsShowBuy(!isShowBuy);
            }}
          >
            <Image
              src={"/icon/cross.png"}
              alt={"cross"}
              height={79}
              width={81}
              className="z-[99] absolute top-[8rem] right-0 hover:opacity-50 ease-out duration-200"
            />
          </button>
        )}

        {/* Title Section */}
        <div className="flex flex-col items-center justify-start pt-32">
          <PixelTitle
            text={"Egg Market"}
            className={"ty-h1 text-accent-01"}
            color={"#1b1d28"}
          />
          <p
            className={cn(jersey.className, "ty-h4 text-accent-01 text-center")}
          >
            Select and Choose an Egg Pack based on rarity you want.
          </p>
        </div>

        {/* Egg Pack Buttons */}
        <div className="flex flex-row items-center justify-center gap-2 w-full">
          {egg_market.map((data, index) => {
            const isVisible = rarity == null || rarity === data.tiers;

            return (
              <button
                key={index}
                disabled={!isShowBuy || userPurchaseCount < amount}
                onClick={() => {
                  if (isVisible) {
                    setRarity(data.tiers as RarityType);
                    setIsShowBuy(true);
                  }
                  if (isShowBuy) {
                    handleIncrement(data.tiers);
                  }
                }}
                className={cn(
                  "flex flex-col items-center justify-start -mx-[3rem] mt-[3rem] relative select-none ease-out duration-300",
                  userPurchaseCount < amount
                    ? "cursor-not-allowed"
                    : "cursor-pointer",
                  `${index === 0 && "z-[3]"}`,
                  `${index === 1 && "z-[2]"}`,
                  `${index === 2 && "z-[1]"}`,
                  `${
                    data.tiers === rarity || rarity === null
                      ? "opacity-100"
                      : "grayscale brightness-50"
                  }`
                )}
              >
                <div
                  className={cn(
                    "flex flex-col justify-center items-center p-2 min-w-[196px] border-2 border-accent-01 bg-dark shadow-[0_4px_0_0_#1B1D28] absolute z-[4]",
                    `${index === 0 && "-top-[4rem]"}`,
                    `${index === 1 && "top-[3rem]"}`,
                    `${index === 2 && "left-[7rem]"}`
                  )}
                >
                  <h4 className={cn(jersey.className, "ty-h4 text-accent-01")}>
                    {data.name}
                  </h4>
                  {(data?.sui > 0 || data?.sht > 0) && (
                    <TokenDetailsCard sht={data.sht} sui={data.sui} />
                  )}
                </div>

                <div
                  className={cn(
                    `${index === 0 && "z-[3] -rotate-[15deg] -mr-[3rem]"}`,
                    `${index === 1 && "z-[2]"}`,
                    `${index === 2 && "z-[1] rotate-[15deg] -ml-[3rem]"}`,
                    "group"
                  )}
                >
                  <Image
                    src={data.image}
                    alt={data.name}
                    height={data.height}
                    width={data.width}
                    unoptimized
                    loading="eager"
                    priority
                    className={cn(
                      "w-full max-w-[300px]",
                      `${index === 0 && "xl:max-w-[390px] -mb-[4rem] "}`,
                      `${index === 1 && "xl:max-w-[500px] mb-[2rem] "}`,
                      `${index === 2 && "xl:max-w-[410px] mb-[2rem] "}`,
                      `${isVisible ? "group-hover:hidden" : ""}`
                    )}
                  />

                  <Image
                    src={data.hoverImage}
                    alt={data.name}
                    height={data.height}
                    width={data.width}
                    unoptimized
                    priority
                    loading="eager"
                    className={cn(
                      "w-full max-w-[300px] hidden",
                      `${index === 0 && "xl:max-w-[390px] -mb-[4rem]"}`,
                      `${index === 1 && "xl:max-w-[500px] mb-[2rem]"}`,
                      `${index === 2 && "xl:max-w-[410px] mb-[2rem]"}`,
                      `${isVisible ? "group-hover:block" : ""}`
                    )}
                  />

                  <Image
                    src={"/assets/game/egg-market/sparkles.webp"}
                    alt={data.name}
                    height={data.height}
                    width={data.width}
                    unoptimized
                    priority
                    loading="eager"
                    className={cn(
                      "w-full absolute top-0 right-0",
                      `${index === 0 && "hidden"}`,
                      `${index === 1 && "hidden"}`,
                      `${index === 2 && "xl:max-w-[410px] mb-[2rem]"}`
                    )}
                  />
                </div>

                <AnimatePresence>
                  {(plusOneMap[data.tiers] || []).map((id) => (
                    <motion.span
                      key={id}
                      initial={{ opacity: 0, y: 0, scale: 0.8 }}
                      animate={{ opacity: 1, y: -60, scale: 1.2 }}
                      exit={{ opacity: 0, y: -80 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className={cn(
                        jersey.className,
                        "absolute top-[2rem] text-accent-01 text-6xl font-bold pointer-events-none select-none z-[99]"
                      )}
                    >
                      +1
                    </motion.span>
                  ))}
                </AnimatePresence>
              </button>
            );
          })}
        </div>
        {/* Buy Egg Pack */}
        {!isShowBuy ? (
          <div className="absolute bottom-[8rem] flex flex-col justify-center items-center z-[999] w-full max-w-[250px]">
            {isWhitelistPhase === true &&
            formatCountdown(timeRemaining) !== "Ended" ? (
              <>
                {isWhitelisted === true ? (
                  <>
                    <div className="flex items-center justify-between w-full gap-2 px-2 border-[1.5px] border-dark bg-dark max-w-[240px]">
                      <h1
                        className={cn(
                          jersey.className,
                          "ty-h6 text-[#FFFBF9]/50"
                        )}
                      >
                        Whitelist mint
                      </h1>
                      <h1
                        className={cn(jersey.className, "ty-h6 text-[#AEFF8D]")}
                      >
                        You are eligible!
                      </h1>
                    </div>
                    <button
                      disabled={userPurchaseCount >= 3}
                      onClick={() => setIsShowBuy(!isShowBuy)}
                      className={cn(
                        "ease-out duration-200",
                        userPurchaseCount >= 3
                          ? "cursor-not-allowed"
                          : "cursor-pointer hover:opacity-75 "
                      )}
                    >
                      <Image
                        src={
                          userPurchaseCount >= 3
                            ? "/assets/game/egg-market/btn-egg-pack.png"
                            : "/assets/game/egg-market/buy-egg-pack.png"
                        }
                        alt={"buy egg pack"}
                        priority
                        loading="eager"
                        height={79}
                        width={257}
                        className={cn("z-[99] relative")}
                      />
                    </button>
                    <MintProgress
                      current={whitelistSold ?? 0}
                      total={GENESIS_BATCH.WHITELIST_ALLOCATION}
                      timeLeft={formatCountdown(timeRemaining)}
                      className="max-w-[240px]"
                    />
                  </>
                ) : (
                  <NineSlicePanelV2
                    corners={{
                      bg1Image: "/hud/dark-green/bg1-ref.png",
                      bg3Image: "/hud/dark-green/bg3-ref.png",
                      bg7Image: "/hud/dark-green/bg7-ref.png",
                      bg9Image: "/hud/dark-green/bg9-ref.png",
                    }}
                    edges={{
                      bg2Image: "/hud/dark-green/bg2-ref.png",
                      bg8Image: "/hud/dark-green/bg8-ref.png",
                      bg4Image: "/hud/dark-green/bg4-ref.png",
                      bg6Image: "/hud/dark-green/bg6-ref.png",
                    }}
                    className="min-w-[250px] max-h-[99px] relative"
                    bg5Image={"/hud/dark-green/bg5-ref.png"}
                  >
                    <div className="flex flex-col items-center justify-center pt-4 w-full">
                      <PixelDescriptions
                        text={"WHITELIST MINT"}
                        className={"text-accent-01 ty-h3"}
                        color={"#1B1D28"}
                      />

                      <MintProgress
                        current={whitelistSold ?? 0}
                        total={GENESIS_BATCH.WHITELIST_ALLOCATION}
                        className="w-full"
                      />
                    </div>
                  </NineSlicePanelV2>
                )}
              </>
            ) : (
              <>
                <div className="flex items-center justify-between w-full gap-2 px-2 border-[1.5px] border-dark bg-dark max-w-[240px]">
                  <h1
                    className={cn(jersey.className, "ty-h6 text-[#FFFBF9]/50")}
                  >
                    FCFS mint
                  </h1>
                  <h1 className={cn(jersey.className, "ty-h6 text-[#AEFF8D]")}>
                    Public Sale
                  </h1>
                </div>
                <button
                  onClick={() => setIsShowBuy(!isShowBuy)}
                  className={cn("ease-out duration-200")}
                >
                  <Image
                    src={"/assets/game/egg-market/buy-egg-pack.png"}
                    alt={"buy egg pack"}
                    priority
                    loading="eager"
                    height={79}
                    width={257}
                    className={cn("z-[99] relative")}
                  />
                </button>
                <MintProgress
                  current={totalMinted ?? 0}
                  total={GENESIS_BATCH.TOTAL_SUPPLY}
                  timeLeft="In progress"
                  className="max-w-[240px]"
                />
              </>
            )}
          </div>
        ) : (
          <PayNow />
        )}
        <div className="flex justify-center items-center border-4 border-b-0 border-dark">
          <div className="flex flex-row items-center justify-center gap-2 border border-b-0 border-accent-01 bg-dark py-2">
            <div className="min-w-[156px] flex flex-col items-center justify-center">
              <h1 className={cn(jersey.className, "ty-h4 font-normal")}>
                <span className="text-accent-01">{totalMinted} </span>
                <span className="text-accent-01/50">
                  / {GENESIS_BATCH.TOTAL_SUPPLY}
                </span>
              </h1>
              <h1 className={cn(jersey.className, "ty-h6 text-accent-01")}>
                BATCH 01 MINT
              </h1>
            </div>
            <div className="min-w-[156px] flex flex-col items-center justify-center">
              <div className="min-w-[156px] flex flex-col items-center justify-center">
                <h1 className={cn(jersey.className, "ty-h4 font-normal")}>
                  <span className="text-accent-01">{totalMinted} </span>
                  <span className="text-accent-01/50">
                    / {NFT_SUPPLY.MAX_TOTAL_SUPPLY}
                  </span>
                </h1>
                <h1 className={cn(jersey.className, "ty-h6 text-accent-01")}>
                  TOTAL MINT
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EggMarketSection;

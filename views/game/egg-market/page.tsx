/* eslint-disable no-var */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import PixelTitle from "@/components/pixel-title";
import { cn, formatCountdown } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import MintProgress from "@/components/game/mint-progress";
import ReferralSection from "@/views/game/egg-market/referral-section";

import PayNow from "./pay-now";
import { usePayNow } from "@/lib/store/pay-now";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { useCurrentAccount } from "@mysten/dapp-kit";
import {
  useCooldownStatus,
  useIsWhitelisted,
  useLaunchEventStatus,
  usePackPrices,
  usePackSupplyStatus,
  useTotalDucksMinted,
  useUserWhitelistPurchases,
  useBatchDisplayInfo,
  useSupplyConstants,
  usePerTypeSupplyStatus,
  useUserReferrer,
} from "@/lib/hooks/useContractQuery";
import { useIncrementStore } from "@/lib/store/increment-store";
import TokenDetailsCard from "@/components/game/token-details-card";
import NineSlicePanelV2 from "@/components/game/nine-slice-panel-v2";
import PixelDescriptions from "@/components/pixel-description";
import CooldownProgress from "@/components/game/cooldown-progress";
import useSounds from "@/hooks/useSounds";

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

  const { data: supplyData } = usePackSupplyStatus();
  const { data: supplyConstants } = useSupplyConstants();

  const { data: cooldownStatus } = useCooldownStatus();
  const { data: batchDisplayInfo } = useBatchDisplayInfo();
  const { data: perTypeSupply } = usePerTypeSupplyStatus();
  const { data: currentReferrer } = useUserReferrer();

  const hasReferrerSet =
    currentReferrer !== null && currentReferrer !== undefined;

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [newBasicLimit, setNewBasicLimit] = useState<number>(0);

  useEffect(() => {
    if (perTypeSupply) {
      setNewBasicLimit(perTypeSupply.maxBasicPerBatch);
    }
  }, [perTypeSupply]);

  // console.log("testing " + perTypeSupply?.basicRemaining);

  const {
    isShowBuy,
    setIsShowBuy,
    setAmount,
    reset,
    setRarity,
    rarity,
    amount,
    isPayNow,
  } = usePayNow((store) => store);

  const account = useCurrentAccount();
  const isConnected = !!account;
  const { plusOneMap, handleIncrement: increment } = useIncrementStore();
  const [timeRemaining, setTimeRemaining] = useState<string>("");
  const [initialTime, setInitialTime] = useState<any>(null);
  const [totalSecondsRemaining, setTotalSecondsRemaining] = useState<number>(0);
  const [packsAvailable, setPacksAvailable] = useState(true);
  const supplyRef = React.useRef(supplyData);
  const cooldownRef = React.useRef(cooldownStatus);
  const isWhitelistPhase = launchStatus?.isWhitelistPhase || false;
  const whitelistSold = launchStatus?.whitelistPacksSold || 0;
  const userPurchaseCount = userPurchases || 0;
  const MAX_TOTAL_SUPPLY = supplyConstants?.maxTotalSupply || 5555;
  const WHITELIST_ALLOCATION = supplyConstants?.whitelistAllocation || 250;
  const { data: pricesData } = usePackPrices();

  const {
    hover,
    btnClick,
    cardHover,
    cardHoverRare,
    cardHoverGolden,
    onClick,
  } = useSounds();

  const egg_market = [
    {
      name: "BASIC EGG PACK",
      tiers: "basic",
      static_image: "/assets/game/egg-market/basic-egg-pack.png",
      image: "/webp/static/common-reflect.webp",
      hoverImage: "/webp/hover/common-hover.webp",
      height: 546.255,
      width: 417.337,
      static_height: 546.255,
      static_width: 417.337,
      sht: pricesData?.basicShtCost
        ? Number(pricesData.basicShtCost) / 1e9
        : 7000,
      sui: pricesData?.basicSuiCost ? Number(pricesData.basicSuiCost) / 1e9 : 3,
      btnImage: "/assets/game/egg-market/btn-basic.png",
    },
    {
      name: "RARE EGG PACK",
      tiers: "rare",
      static_image: "/assets/game/egg-market/rare-egg-pack.png",
      image: "/webp/static/rare-reflect.webp",
      hoverImage: "/webp/hover/rare-hover.webp",
      height: 612,
      width: 464.089,
      static_height: 612,
      static_width: 464.089,
      sht: pricesData?.rareShtCost
        ? Number(pricesData.rareShtCost) / 1e9
        : 15000,
      sui: pricesData?.rareSuiCost ? Number(pricesData.rareSuiCost) / 1e9 : 8,
      btnImage: "/assets/game/egg-market/btn-rare.png",
    },
    {
      name: "GOLDEN EGG PACK",
      tiers: "golden",
      static_image: "/assets/game/egg-market/golden-egg-pack.png",
      image: "/webp/static/golden-reflect.webp",
      hoverImage: "/webp/hover/golden-hover.webp",
      height: 566,
      width: 432,
      static_height: 612,
      static_width: 464.089,
      sht: pricesData?.goldenShtCost
        ? Number(pricesData.goldenShtCost) / 1e9
        : 25000,
      sui: pricesData?.goldenSuiCost
        ? Number(pricesData.goldenSuiCost) / 1e9
        : 15,
      btnImage: "/assets/game/egg-market/btn-golden.png",
    },
  ];

  const getDisplayPacksMinted = () => {
    if (!supplyData) return 0;

    const cooldownEnded =
      !cooldownStatus?.inCooldown && cooldownStatus?.timeRemaining === 0;
    const previousBatchCompleted =
      batchDisplayInfo?.previousBatchCompleted ?? false;
    const supplyNotResetYet = supplyData.remainingPacks === 0;

    if (cooldownEnded && previousBatchCompleted && supplyNotResetYet) {
      return 0;
    }

    return supplyData.packsMinted;
  };

  const displayPacksMinted = getDisplayPacksMinted();

  // console.log("testing" + ((supplyData?.batchTotal ?? 0) - displayPacksMinted));

  const handleIncrement = (tiers: string) => {
    if (!isShowBuy) return;

    if (rarity && tiers === rarity) {
      const limit = globalMaxLimit;

      if (amount >= limit) return;

      setAmount(amount + 1);
      increment(tiers);
    }
  };

  const [timeWhitelistRemaining, setTimeWhitelistRemaining] = useState(0);

  // 1. Determine if whitelist is actually active
  const whitelistActive =
    isWhitelistPhase === true && timeWhitelistRemaining > 0;

  // 2. Phase limit
  const phaseLimit = whitelistActive ? 3 : 5;

  // 3. Per-user remaining limit
  // Only apply userPurchaseCount during whitelist
  const userRemainingFromWhitelist = whitelistActive
    ? Math.max(phaseLimit - userPurchaseCount, 0)
    : phaseLimit;

  // 4. Supply remaining
  const batchRemaining = Math.max(
    (supplyData?.batchTotal ?? 0) - displayPacksMinted,
    0
  );

  // 5. FINAL global minting limit
  const globalMaxLimit = Math.min(userRemainingFromWhitelist, batchRemaining);

  useEffect(() => {
    if (launchStatus?.whitelistEndTime) {
      const updateTimer = () => {
        const now = Date.now();
        const remaining = Math.max(0, launchStatus.whitelistEndTime - now);
        setTimeWhitelistRemaining(remaining);
      };

      // Update immediately
      updateTimer();

      // Then update every second
      const interval = setInterval(updateTimer, 1000);

      return () => clearInterval(interval);
    }
  }, [launchStatus?.whitelistEndTime]);

  useEffect(() => {
    supplyRef.current = supplyData;
  }, [supplyData]);

  useEffect(() => {
    cooldownRef.current = cooldownStatus;
  }, [cooldownStatus]);

  useEffect(() => {
    const interval = setInterval(() => {
      const s = supplyRef.current;
      const c = cooldownRef.current;

      // If supply not ready
      if (!s) {
        setTimeRemaining("Loading...");
        return;
      }

      // Store initialTime only once
      if (c?.inCooldown && initialTime === null) {
        setInitialTime(Math.floor(c.timeRemaining / 1000));
      }

      // Always update remaining seconds
      if (c?.inCooldown) {
        setTotalSecondsRemaining(Math.floor(c.timeRemaining / 1000));
      } else {
        setTotalSecondsRemaining(0);
      }

      // ---- TIME STRING OUTPUT ----
      if (c?.inCooldown) {
        const remaining = c.timeRemaining;

        if (remaining <= 0) {
          setTimeRemaining("Ready for new batch!");
        } else {
          const hours = Math.floor(remaining / 3600000);
          const minutes = Math.floor((remaining % 3600000) / 60000);
          const seconds = Math.floor((remaining % 60000) / 1000);

          const parts = [];
          if (hours > 0) parts.push(`${hours}h`);
          if (minutes > 0) parts.push(`${minutes}m`);
          if (seconds > 0 || parts.length === 0) parts.push(`${seconds}s`);

          setTimeRemaining(parts.join(" "));
        }
      } else if (s.remainingPacks > 0) {
        setTimeRemaining(
          `${batchDisplayInfo?.displayBatch ?? s.currentBatchNumber}`
        );
      } else if (!c?.inCooldown && c?.timeRemaining === 0) {
        setTimeRemaining(
          `${batchDisplayInfo?.currentBatch ?? (s.currentBatchNumber || 0) + 1}`
        );
      }

      // ---- Packs available ----
      const hasPacks = (s?.remainingPacks || 0) > 0;
      const cooldownEnded =
        !c?.inCooldown &&
        c?.timeRemaining === 0 &&
        (s?.remainingPacks || 0) === 0;

      setPacksAvailable((hasPacks || cooldownEnded) && !c?.inCooldown);
    }, 1000);

    return () => clearInterval(interval);
  }, [
    batchDisplayInfo,
    initialTime,
    totalSecondsRemaining, // important fix
  ]);

  const gameInitialized = (supplyData?.lastRefreshTime ?? 0) > 0;

  const hide = "hidden";
  const show = "auto";

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    isPayNow
      ? (document.body.style.overflowY = hide)
      : (document.body.style.overflowY = show);
  }, [isPayNow]);

  if (!isConnected) return <NoWallet />;

  return (
    <div className="flex justify-center items-end bg-[url('/assets/game/background/store-bg.webp')] bg-bottom bg-no-repeat bg-cover min-h-[100dvh] overflow-hidden relative">
      {!hasReferrerSet && <ReferralSection />}

      {isShowBuy && (
        <div className="fixed top-0 left-0 h-full w-full bg-[#000000] opacity-50"></div>
      )}
      {/* Background images */}
      <Image
        src={"/assets/game/background/bg-back-nest.png"}
        alt={"front-nest"}
        height={500}
        width={1480}
        className="absolute bottom-[14.5rem] min-w-[900px] md:min-w-[1600px] md:bottom-[4rem] z-[1] brightness-110 max-w-[1600px] flex w-full"
        unoptimized
      />
      <Image
        src={"/assets/game/background/bg-front-nest.png"}
        alt={"front-nest"}
        height={500}
        width={1480}
        className="absolute bottom-[14.5rem] min-w-[900px] md:min-w-[1600px] md:bottom-[4rem] z-[9] brightness-110 max-w-[1600px] flex w-full pointer-events-none"
        unoptimized
      />
      <div className="flex flex-col items-center justify-end relative w-full max-w-[1312px]">
        {/* Close button when success modal is active */}
        {isShowBuy && (
          <button
            onMouseEnter={hover}
            onMouseDown={btnClick}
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
              className="z-[99] absolute top-[20rem] md:top-[8rem] right-0 hover:opacity-50 ease-out duration-200 w-full max-w-[50px] md:max-w-[81px]"
            />
          </button>
        )}

        {/* Title Section */}
        <div className="flex flex-col items-center justify-start pt-32 md:pb-[5rem] -mb-[4rem] md:pt-32">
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
        <div className="flex flex-row items-center justify-center gap-[7rem] mb-[4rem] w-full min-h-[650px] relative">
          {egg_market.map((data, index) => {
            const isVisible = rarity == null || rarity === data.tiers;

            return (
              <div
                key={index}
                className={cn(
                  "flex",
                  `${index === 0 && "z-[3] "}`,
                  `${index === 1 && "z-[2]"}`,
                  `${index === 2 && "z-[1] "}`
                )}
              >
                <div
                  className={cn(
                    "flex flex-col justify-center items-center p-2 md:min-w-[196px] border-2 border-accent-01 bg-dark shadow-[0_4px_0_0_#1B1D28] absolute z-[4] px-4",
                    `${
                      index === 0 &&
                      "absolute md:top-[14%] left-[0%] md:left-[20%] transform -translate-x-[0%] md:-translate-x-[20%] md:-translate-y-[14%]"
                    }`,
                    `${
                      index === 1 &&
                      "absolute md:top-[10%] left-[49%] transform -translate-x-[49%] md:-translate-y-[10%]"
                    }`,
                    `${
                      index === 2 &&
                      "absolute md:top-[12%] left-[100%] -translate-x-[100%] md:left-[82%]  transform md:-translate-x-[82%] md:-translate-y-[12%]"
                    }`
                  )}
                >
                  <h4
                    className={cn(
                      jersey.className,
                      "ty-title md:ty-h4 text-accent-01 whitespace-nowrap"
                    )}
                  >
                    {data.name}
                  </h4>
                  {(data?.sui > 0 || data?.sht > 0) && (
                    <TokenDetailsCard sht={data.sht} sui={data.sui} />
                  )}
                </div>
                <button
                  onMouseEnter={() => {
                    if (data?.tiers === "basic") {
                      cardHover();
                    }
                    if (data?.tiers === "rare") {
                      cardHoverRare();
                    }
                    if (data?.tiers === "golden") {
                      cardHoverGolden();
                    }
                  }}
                  onMouseDown={onClick}
                  disabled={
                    !isShowBuy ||
                    !isVisible ||
                    amount > globalMaxLimit ||
                    (perTypeSupply?.basicRemaining === 0 &&
                      data?.tiers === "basic") ||
                    (perTypeSupply?.rareRemaining === 0 &&
                      data?.tiers === "rare") ||
                    (perTypeSupply?.goldenRemaining === 0 &&
                      data?.tiers === "golden")
                  }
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
                    "flex flex-col items-center justify-start -mx-[3rem] mt-[6rem]  select-none ease-out duration-300",
                    `${
                      data.tiers === rarity || rarity === null
                        ? "opacity-100"
                        : "grayscale brightness-50"
                    }`
                  )}
                >
                  <div
                    className={cn(
                      `${index === 0 && "z-[3] -rotate-[15deg] -mr-[3rem]"}`,
                      `${index === 1 && "z-[2]"}`,
                      `${
                        index === 2 &&
                        "z-[1] rotate-[15deg] -ml-[3rem] -mb-[3rem]"
                      }`,
                      "group relative"
                    )}
                  >
                    <Image
                      src={
                        data.tiers === rarity ||
                        rarity === null ||
                        !isShowBuy ||
                        amount > globalMaxLimit
                          ? data.image
                          : data.static_image
                      }
                      alt={data.name}
                      height={data.height}
                      width={data.width}
                      unoptimized
                      loading="eager"
                      priority
                      className={cn(
                        "w-full max-w-[150px] md:max-w-[300px]  md:min-h-[400px] ease-out duration-300 ",
                        `${index === 0 && "xl:max-w-[290px] -mb-[4rem] "}`,
                        `${index === 1 && "xl:max-w-[360px] mb-[2rem] "}`,
                        `${index === 2 && "xl:max-w-[310px] mb-[2rem] "}`,
                        `${isShowBuy && isVisible ? "group-hover:hidden" : ""}`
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
                        "w-full max-w-[150px] md:max-w-[300px]  md:min-h-[400px] hidden ease-out duration-300 ",
                        `${index === 0 && "xl:max-w-[290px] -mb-[4rem] "}`,
                        `${
                          index === 1 &&
                          "xl:max-w-[360px] mb-[2rem] scale-[1.05]"
                        }`,
                        `${index === 2 && "xl:max-w-[310px] mb-[2rem]"}`,
                        `${isShowBuy && isVisible ? "group-hover:block" : ""}`
                      )}
                    />

                    {data.tiers === rarity || rarity === null ? (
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
                    ) : (
                      ""
                    )}
                  </div>

                  {amount < 5 && (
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
                          <PixelTitle
                            text={"+1"}
                            className={
                              "text-accent-01 text-[96px] font-bold pointer-events-none select-none z-[999]"
                            }
                            color={"#000"}
                          />
                        </motion.span>
                      ))}
                    </AnimatePresence>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Buy Egg Pack */}
        {!isShowBuy ? (
          <>
            {gameInitialized && (
              <div className="absolute bottom-[8rem] flex flex-col justify-center items-center z-[999] w-full max-w-[250px]">
                {isWhitelistPhase === true && timeWhitelistRemaining > 0 ? (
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
                            className={cn(
                              jersey.className,
                              "ty-h6 text-[#AEFF8D]"
                            )}
                          >
                            You are eligible!
                          </h1>
                        </div>
                        <button
                          onMouseEnter={hover}
                          onMouseDown={btnClick}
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
                          total={WHITELIST_ALLOCATION}
                          timeLeft={formatCountdown(
                            Number(timeWhitelistRemaining)
                          )}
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
                            total={WHITELIST_ALLOCATION}
                            className="w-full"
                          />
                        </div>
                      </NineSlicePanelV2>
                    )}
                  </>
                ) : (
                  <>
                    {packsAvailable && !cooldownStatus?.inCooldown ? (
                      <>
                        {(totalMinted ?? 0) === MAX_TOTAL_SUPPLY ? (
                          <>
                            <div className="flex items-center justify-between w-full gap-2 px-2 border-[1.5px] border-dark bg-dark max-w-[240px]">
                              <h1
                                className={cn(
                                  jersey.className,
                                  "ty-h6 text-[#FFFBF9]/50"
                                )}
                              >
                                COLLECTION
                              </h1>
                              <h1
                                className={cn(
                                  jersey.className,
                                  "ty-h6 text-[#AEFF8D]"
                                )}
                              >
                                Sold out!
                              </h1>
                            </div>
                            <button
                              className={cn(
                                "ease-out duration-200 cursor-not-allowed"
                              )}
                            >
                              <Image
                                src={"/assets/game/egg-market/btn-egg-pack.png"}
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
                              total={MAX_TOTAL_SUPPLY}
                              timeLeft="Finished"
                              className="max-w-[240px]"
                            />
                          </>
                        ) : (
                          <>
                            {Number(timeRemaining) >= 1 ? (
                              <>
                                <div className="flex items-center justify-between w-full gap-2 px-2 border-[1.5px] border-dark bg-dark max-w-[240px]">
                                  <h1
                                    className={cn(
                                      jersey.className,
                                      "ty-h6 text-[#FFFBF9]/50"
                                    )}
                                  >
                                    BATCH 0
                                    {cooldownStatus?.inCooldown
                                      ? batchDisplayInfo?.displayBatch
                                      : batchDisplayInfo?.currentBatch}
                                  </h1>
                                  <h1
                                    className={cn(
                                      jersey.className,
                                      "ty-h6 text-[#AEFF8D]"
                                    )}
                                  >
                                    Public Sale
                                  </h1>
                                </div>
                                <button
                                  onMouseEnter={hover}
                                  onMouseDown={btnClick}
                                  onClick={() => setIsShowBuy(!isShowBuy)}
                                  className={cn("ease-out duration-200")}
                                >
                                  <Image
                                    src={
                                      "/assets/game/egg-market/buy-egg-pack.png"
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
                                  current={displayPacksMinted}
                                  total={supplyData?.batchTotal}
                                  timeLeft="In progress"
                                  className="max-w-[240px]"
                                />
                              </>
                            ) : (
                              <>
                                {/* Genesis Batch */}

                                <div className="flex items-center justify-between w-full gap-2 px-2 border-[1.5px] border-dark bg-dark max-w-[240px]">
                                  <h1
                                    className={cn(
                                      jersey.className,
                                      "ty-h6 text-[#FFFBF9]/50"
                                    )}
                                  >
                                    FCFS mint
                                  </h1>
                                  <h1
                                    className={cn(
                                      jersey.className,
                                      "ty-h6 text-[#AEFF8D]"
                                    )}
                                  >
                                    Public Sale
                                  </h1>
                                </div>
                                <button
                                  onMouseEnter={hover}
                                  onMouseDown={btnClick}
                                  onClick={() => setIsShowBuy(!isShowBuy)}
                                  className={cn("ease-out duration-200")}
                                >
                                  <Image
                                    src={
                                      "/assets/game/egg-market/buy-egg-pack.png"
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
                                  current={totalMinted ?? 0}
                                  total={supplyData?.batchTotal}
                                  timeLeft="In progress"
                                  className="max-w-[240px]"
                                />
                              </>
                            )}
                          </>
                        )}
                      </>
                    ) : (
                      <>
                        <div className="flex items-center justify-between w-full gap-2 px-2 border-[1.5px] border-dark bg-dark max-w-[240px]">
                          {(supplyData?.currentBatchNumber ?? 0) === 0 ? (
                            <>
                              <h1
                                className={cn(
                                  jersey.className,
                                  "ty-h6 text-[#FFFBF9]/50"
                                )}
                              >
                                FCFS mint
                              </h1>
                            </>
                          ) : (
                            <>
                              <h1
                                className={cn(
                                  jersey.className,
                                  "ty-h6 text-[#FFFBF9]/50"
                                )}
                              >
                                Batch{" "}
                                {batchDisplayInfo?.displayBatch === 0
                                  ? "Genesis"
                                  : batchDisplayInfo?.displayBatch}
                              </h1>
                            </>
                          )}

                          <h1
                            className={cn(
                              jersey.className,
                              "ty-h6 text-[#AEFF8D]"
                            )}
                          >
                            Sold out!
                          </h1>
                        </div>
                        <button
                          // onClick={() => setIsShowBuy(!isShowBuy)}
                          className={cn("ease-out duration-200")}
                        >
                          <Image
                            src={"/assets/game/egg-market/btn-egg-pack.png"}
                            alt={"buy egg pack"}
                            priority
                            loading="eager"
                            height={79}
                            width={257}
                            className={cn("z-[99] relative cursor-not-allowed")}
                          />
                        </button>

                        <CooldownProgress
                          timeLeft={timeRemaining}
                          timeLeftSeconds={totalSecondsRemaining} // remaining seconds
                          initialSeconds={initialTime} // 24 hours
                        />
                      </>
                    )}
                  </>
                )}
              </div>
            )}
          </>
        ) : (
          <PayNow
            maxLimit={globalMaxLimit}
            // disabled={0}
            egg_market={egg_market}
          />
        )}

        <div
          className={cn(
            gameInitialized ? "opacity-100" : "opacity-0",
            "flex justify-center items-center border-4 border-b-0 border-dark"
          )}
        >
          <div className="flex flex-row items-center justify-center gap-8 border border-b-0 border-accent-01 bg-dark py-2 px-4">
            {(totalMinted ?? 0) >= MAX_TOTAL_SUPPLY ? (
              ""
            ) : (
              <div className=" flex flex-col items-center justify-center">
                <h1 className={cn(jersey.className, "ty-h4 font-normal")}>
                  <span className="text-accent-01">{displayPacksMinted} </span>
                  <span className="text-accent-01/50">
                    / {supplyData?.batchTotal}
                  </span>
                </h1>
                <h1 className={cn(jersey.className, "ty-h6 text-accent-01")}>
                  BATCH{" "}
                  {cooldownStatus?.inCooldown ? (
                    <>
                      {batchDisplayInfo?.displayBatch === 0
                        ? "GENESIS"
                        : batchDisplayInfo?.displayBatch}
                    </>
                  ) : (
                    <>
                      {batchDisplayInfo?.currentBatch === 0
                        ? "GENESIS"
                        : batchDisplayInfo?.currentBatch}
                    </>
                  )}{" "}
                  MINT
                </h1>
              </div>
            )}

            <div className=" flex flex-col items-center justify-center">
              <div className=" flex flex-col items-center justify-center">
                <h1 className={cn(jersey.className, "ty-h4 font-normal")}>
                  <span className="text-accent-01">{totalMinted} </span>
                  <span className="text-accent-01/50">
                    / {MAX_TOTAL_SUPPLY}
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

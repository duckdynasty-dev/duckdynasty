/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { cn, truncateAddressV2 } from "@/lib/utils";
import NestCardText from "@/components/nest-card-text";
import UpgradeNest from "@/views/game/the-nest/upgrade-nest/page";
import PixelDescriptions from "@/components/pixel-description";
import { jersey } from "@/public/fonts";

// Duck stats by rarity
const DUCK_STATS: Record<
  number,
  { baseLuck: number; multiplier: number; reward: number }
> = {
  0: { baseLuck: 40, multiplier: 1, reward: 100 }, // Common
  1: { baseLuck: 50, multiplier: 3, reward: 300 }, // Queen
  2: { baseLuck: 60, multiplier: 5, reward: 500 }, // King
  3: { baseLuck: 85, multiplier: 7, reward: 700 }, // Golden
};

const HARVEST_INTERVAL = 14400000; // 4 hours in ms

interface NestData {
  id: string;
  nestIndex: number;
  level: number;
  hasDuck: boolean;
  duck?: {
    id: string;
    name: string;
    rarity: number;
    rarityName: string;
    luck: number;
    multiplier: number;
    timeUntilHarvest: string;
    canHarvest: boolean;
    lastHarvest: number;
  };
}

export function NestCard({
  nestIndex,
  nest,
  onCreateNest,
  onStake,
  onUnstake,
  onHarvest,
  onUpgrade,
  isLoading,
}: {
  nestIndex: number;
  nest: NestData | null;
  onCreateNest: (slotIndex: number) => void;
  onStake: (id: string) => void;
  onUnstake: (id: string) => void;
  onHarvest: (id: string) => void;
  onUpgrade: (id: string, level: number) => void;
  isLoading?: boolean;
}) {
  const [timeUntilHarvest, setTimeUntilHarvest] = useState("");
  const [remainingTime, setRemainingTime] = useState(0);

  const totalTime = HARVEST_INTERVAL;

  // TIMING SYSTEM
  useEffect(() => {
    if (!nest?.duck) return;

    const updateTimer = () => {
      const now = Date.now();
      const lastHarvest = nest.duck!.lastHarvest || 0;
      const nextHarvest = lastHarvest + HARVEST_INTERVAL;
      const remaining = nextHarvest - now;

      setRemainingTime(remaining);

      if (remaining <= 0) {
        setTimeUntilHarvest("Ready!");
      } else {
        const hours = Math.floor(remaining / 3600000);
        const minutes = Math.floor((remaining % 3600000) / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);

        setTimeUntilHarvest(
          `${hours > 0 ? `${hours}h ` : ""}${minutes}m ${
            seconds < 10 ? "0" + seconds : seconds
          }s`
        );
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [nest]);

  // NEST NOT CREATED
  if (!nest) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-end gap-4 py-8 min-h-[650px] min-w-[256px] max-w-[256px] group z-[999]",
          "hover:bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.05)_20%,rgba(255,255,255,0.10)_20.01%,rgba(255,255,255,0.20)_40%,rgba(255,255,255,0.20)_75%,rgba(255,255,255,0.30)_75%,rgba(255,255,255,0.40)_100%)]"
        )}
      >
        <button onClick={() => onCreateNest(nestIndex)}>
          <Image
            src={"/assets/game/the-nest/get-nest.png"}
            alt={"get nest"}
            height={79}
            width={209}
            unoptimized
            className="hover:opacity-75 duration-200 ease-out"
          />
        </button>

        <NestCardText
          title={"LEVEL 1 | FREE MINT"}
          className="group-hover:bg-green-04 ease-out duration-200"
        />
      </div>
    );
  }

  // NEST WITHOUT DUCK
  if (!nest.hasDuck) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-end gap-[38px] pt-8 pb-12 min-h-[650px] min-w-[256px] max-w-[256px] group",
          "hover:bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.05)_20%,rgba(255,255,255,0.10)_20.01%,rgba(255,255,255,0.20)_40%,rgba(255,255,255,0.20)_75%,rgba(255,255,255,0.30)_75%,rgba(255,255,255,0.40)_100%)]"
        )}
      >
        <Image
          src={(() => {
            if (nest?.level === 1)
              return "/assets/game/the-nest/upgrade-nest/nest-level-1.png";
            else if (nest?.level === 2)
              return "/assets/game/the-nest/upgrade-nest/nest-level-2.png";
            else if (nest?.level === 3)
              return "/assets/game/the-nest/upgrade-nest/nest-level-3.png";
            else if (nest?.level === 4)
              return "/assets/game/the-nest/upgrade-nest/nest-level-4.png";
            else return "/assets/game/the-nest/upgrade-nest/nest-level-1.png";
          })()}
          alt={"nest level"}
          height={256}
          width={300}
          unoptimized
          className="-mb-[9rem]"
        />

        <button onClick={() => onStake(nest.id)}>
          <Image
            src={"/assets/game/the-nest/button/select-duck.png"}
            alt={"get nest"}
            height={79}
            width={209}
            unoptimized
            className="hover:opacity-75 duration-200 ease-out"
          />
        </button>

        <UpgradeNest onUpgrade={onUpgrade} nest={nest} />
      </div>
    );
  }

  // ⭐ NEST WITH DUCK — FINAL VERSION WITH LIQUID FILL ⭐
  const percent = Math.max(0, (remainingTime / totalTime) * 100);

  return (
    <div className="flex flex-col items-center justify-end min-h-[650px] min-w-[256px] max-w-[256px] relative">
      {/* BUBBLE CONTAINER */}
      <div className="absolute bottom-[25rem] right-0 z-[10]">
        <div className="relative w-[128px] h-[128px] flex flex-col items-center justify-end">
          {/* BUBBLE */}
          <Image
            src={
              remainingTime <= 0
                ? "/assets/game/the-nest/bubbles/colored-bubbles.png"
                : "/assets/game/the-nest/bubbles/bubble.png"
            }
            alt="bubble"
            width={136}
            height={150}
            unoptimized
            className="absolute top-0 left-0 w-full h-full object-contain pointer-events-none select-none image-pixelated"
          />

          {/* LIQUID FILL */}
          <div
            className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none"
            style={{
              WebkitMaskImage:
                "url('/assets/game/the-nest/bubbles/bubble.png')",
              WebkitMaskSize: "contain",
              WebkitMaskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskImage: "url('/assets/game/the-nest/bubbles/bubble.png')",
              maskSize: "contain",
              maskRepeat: "no-repeat",
              maskPosition: "center",
            }}
          >
            <div
              className="absolute bottom-0 left-0 w-full bg-[#1B1D28]/[0.5] transition-all duration-500 ease-out"
              style={{
                height: `${percent}%`,
                opacity: remainingTime <= 0 ? 0 : 0.9,
              }}
            />
          </div>

          {/* REWARD NUMBER */}
          <PixelDescriptions
            text={
              DUCK_STATS[nest?.duck!.rarity]?.reward * nest.duck!.multiplier
            }
            className="text-white absolute -top-[1rem] right-[6px] text-[39.06px]"
            color="#1B1D28"
          />

          {/* POTION */}
          <div className="absolute top-[26px] flex items-center justify-center w-full">
            {remainingTime <= 0 ? (
              <button disabled={isLoading} onClick={() => onHarvest(nest.id)}>
                <Image
                  src="/assets/game/the-nest/bubbles/colored-sht-potion.png"
                  alt="SHT"
                  width={60}
                  height={60}
                  unoptimized
                  className="drop-shadow-[2px_2px_0_#000] image-pixelated"
                />
              </button>
            ) : (
              <Image
                src="/assets/game/the-nest/bubbles/sht-potion.png"
                alt="SHT"
                width={60}
                height={60}
                unoptimized
                className="drop-shadow-[2px_2px_0_#000] image-pixelated"
              />
            )}
          </div>

          {/* TIMER + CANCEL */}
          <div className="absolute -bottom-[1.5rem] -z-[1] right-5 w-full max-w-[77px]">
            <p className="text-white text-xs font-normal bg-[#1B1D28] border-[2px] border-black px-1 py-[1px] leading-none text-right">
              {timeUntilHarvest}
            </p>

            <button
              disabled={remainingTime <= 0}
              onClick={() => onUnstake(nest.id)}
              className={`ease-out duration-300 ${
                remainingTime <= 0
                  ? "opacity-0 cursor-default"
                  : "opacity-100 hover:opacity-50"
              }`}
            >
              <Image
                src={"/assets/game/the-nest/bubbles/cancel-btn.png"}
                alt={"cancel"}
                height={21}
                width={77}
                unoptimized
              />
            </button>
          </div>
        </div>
      </div>

      {/* DUCK IMAGE */}
      <Image
        src={(() => {
          if (nest?.duck?.rarityName === "Queen")
            return "/assets/game/the-nest/duck/queen-duck.png";
          else if (nest?.duck?.rarityName === "King")
            return "/assets/game/the-nest/duck/king-duck.png";
          else if (nest?.duck?.rarityName === "Golden")
            return "/assets/game/the-nest/duck/golden-duck.png";
          else return "/assets/game/the-nest/duck/common-duck.png";
        })()}
        alt={"Duck"}
        height={256}
        width={300}
        unoptimized
        className="absolute bottom-[12.8rem] z-[1] -mr-[2rem]"
      />

      {/* CARD */}
      <Image
        src={(() => {
          if (nest?.duck?.rarityName === "Queen")
            return "/assets/game/the-nest/duck/queen-card.png";
          else if (nest?.duck?.rarityName === "King")
            return "/assets/game/the-nest/duck/king-card.png";
          else if (nest?.duck?.rarityName === "Golden")
            return "/assets/game/the-nest/duck/golden-card.png";
          else return "/assets/game/the-nest/duck/common-card.png";
        })()}
        alt={"Duck"}
        height={90}
        width={90}
        unoptimized
        className="absolute bottom-[9rem] z-[2] "
      />

      {/* NEST LEVEL IMAGE */}
      <Image
        src={(() => {
          if (nest?.level === 1)
            return "/assets/game/the-nest/upgrade-nest/nest-level-1.png";
          else if (nest?.level === 2)
            return "/assets/game/the-nest/upgrade-nest/nest-level-2.png";
          else if (nest?.level === 3)
            return "/assets/game/the-nest/upgrade-nest/nest-level-3.png";
          else if (nest?.level === 4)
            return "/assets/game/the-nest/upgrade-nest/nest-level-4.png";
          else return "/assets/game/the-nest/upgrade-nest/nest-level-1.png";
        })()}
        alt={"nest level"}
        height={256}
        width={300}
        unoptimized
        className="-mb-[0.5rem]"
      />

      {/* CARD INFO */}
      <div className="flex flex-col items-start justify-start w-full px-2 mb-[1.5rem]">
        <div className="flex items-center justify-start border border-accent-01 bg-dark w-full">
          <div className="border border-accent-01 bg-blue-01 self-stretch p-1">
            <Image
              src={"/assets/game/the-nest/icons/duck-icon.png"}
              alt={"nest-level"}
              height={32}
              width={32}
            />
          </div>
          <div className="flex justify-between items-center p-2 w-full">
            <div className="flex flex-row gap-1 items-start">
              <h6 className={cn(jersey.className, "ty-h6 text-accent-01")}>
                {nest?.duck?.rarityName}
              </h6>
              <h6
                className={cn(
                  jersey.className,
                  "ty-h6 text-accent-01 opacity-50"
                )}
              >
                {truncateAddressV2(nest?.duck?.id.toString() ?? "")}
              </h6>
            </div>

            {DUCK_STATS[nest.duck!.rarity]?.reward * nest.duck!.multiplier >
            0 ? (
              <button
                onClick={() => onUnstake(nest.id)}
                className={cn(
                  jersey.className,
                  "ty-h6 text-accent-03 underline underline-offset-2"
                )}
              >
                Unstake
              </button>
            ) : (
              ""
            )}
          </div>
        </div>

        <div className="flex items-center justify-start border-t-0 border border-accent-01 bg-dark w-full">
          <div className="border border-t-0 border-accent-01 bg-accent-03 self-stretch p-1">
            <Image
              src={(() => {
                if (nest?.level === 1)
                  return "/assets/game/the-nest/upgrade-nest/nest-level-1.png";
                else if (nest?.level === 2)
                  return "/assets/game/the-nest/upgrade-nest/nest-level-2.png";
                else if (nest?.level === 3)
                  return "/assets/game/the-nest/upgrade-nest/nest-level-3.png";
                else if (nest?.level === 4)
                  return "/assets/game/the-nest/upgrade-nest/nest-level-4.png";
                else return "/cards/common.png";
              })()}
              alt={"nest-level"}
              height={32}
              width={32}
            />
          </div>

          <div className="flex justify-between items-center p-2 w-full">
            <h6 className={cn(jersey.className, "ty-h6 text-accent-01")}>
              Lv. {nest.level}
            </h6>
          </div>
        </div>
      </div>
    </div>
  );
}

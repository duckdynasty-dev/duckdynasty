import React, { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import { useUpgradeNest } from "@/lib/store/upgrade-nest-store";
import PixelTitle from "@/components/pixel-title";
interface NestData {
  id: string | undefined;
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

interface UpgradeNest {
  onUpgrade: (id: string, level: number) => void;
  nest: NestData;
}

const UpgradeNest = ({ onUpgrade, nest }: UpgradeNest) => {
  const { upgradeNest, setUpgradeNest } = useUpgradeNest((store) => store);
  const [id, setId] = useState("");

  return (
    <>
      {upgradeNest && nest?.id === id && (
        <div className="fixed flex justify-center items-center top-0 left-0 w-full h-full bg-[#000000]/[0.50] backdrop-blur-lg z-[999999999]">
          <div className="flex flex-col items-center justify-center max-w-[600px] gap-4 p-8">
            <div className="min-h-[256px] relative flex flex-col justify-center items-center">
              <Image
                src={(() => {
                  if (nest?.level + 1 === 1)
                    return "/assets/game/the-nest/upgrade-nest/nest-level-1.png";
                  else if (nest?.level + 1 === 2)
                    return "/assets/game/the-nest/upgrade-nest/nest-level-2.png";
                  else if (nest?.level + 1 === 3)
                    return "/assets/game/the-nest/upgrade-nest/nest-level-3.png";
                  else if (nest?.level + 1 === 4)
                    return "/assets/game/the-nest/upgrade-nest/nest-level-4.png";
                  else
                    return "/assets/game/the-nest/upgrade-nest/nest-level-4.png";
                })()}
                alt={(() => {
                  if (nest?.level + 1 === 1)
                    return "/assets/game/the-nest/upgrade-nest/nest-level-1.png";
                  else if (nest?.level + 1 === 2)
                    return "/assets/game/the-nest/upgrade-nest/nest-level-2.png";
                  else if (nest?.level + 1 === 3)
                    return "/assets/game/the-nest/upgrade-nest/nest-level-3.png";
                  else if (nest?.level + 1 === 4)
                    return "/assets/game/the-nest/upgrade-nest/nest-level-4.png";
                  else
                    return "/assets/game/the-nest/upgrade-nest/nest-level-4.png";
                })()}
                height={190.974}
                width={300}
                unoptimized
                className="-rotate-[8.71deg]"
              />

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="44"
                height="61"
                viewBox="0 0 44 61"
                fill="none"
                className="absolute top-[67%] left-1/2 transform -translate-x-1/2 -translate-y-[67%] z-[3]"
              >
                <path
                  d="M29.6104 22.3437V26.5283H33.7949V34.8984H37.9805V43.2686H42.165L42.165 58.8242H30.7949L30.7949 50.4541H26.6104V42.084H22.4248V37.8984H21.2402V42.084H17.0547V50.4541H12.8701L12.8701 58.8242H1.5L1.5 43.2686H5.68457L5.68457 34.8984H9.87012L9.87012 26.5283H14.0547V22.3438L29.6104 22.3437Z"
                  fill="#FFFBF9"
                  stroke="#1A7850"
                  stroke-width="3"
                />
                <path
                  d="M29.6104 2.5V6.68457L33.7949 6.68457V15.0547H37.9805V23.4248H42.165L42.165 38.9805H30.7949L30.7949 30.6104H26.6104V22.2402H22.4248V18.0547H21.2402V22.2402H17.0547V30.6104L12.8701 30.6104L12.8701 38.9805H1.5L1.5 23.4248H5.68457L5.68457 15.0547L9.87012 15.0547L9.87012 6.68457L14.0547 6.68457V2.5L29.6104 2.5Z"
                  fill="#FFFBF9"
                  stroke="#1A7850"
                  stroke-width="3"
                />
              </svg>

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
                  else
                    return "/assets/game/the-nest/upgrade-nest/nest-level-1.png";
                })()}
                alt={(() => {
                  if (nest?.level === 1)
                    return "/assets/game/the-nest/upgrade-nest/nest-level-1.png";
                  else if (nest?.level === 2)
                    return "/assets/game/the-nest/upgrade-nest/nest-level-2.png";
                  else if (nest?.level === 3)
                    return "/assets/game/the-nest/upgrade-nest/nest-level-3.png";
                  else if (nest?.level === 4)
                    return "/assets/game/the-nest/upgrade-nest/nest-level-4.png";
                  else
                    return "/assets/game/the-nest/upgrade-nest/nest-level-1.png";
                })()}
                height={150}
                width={150}
                unoptimized
                className="-rotate-[8.71deg] grayscale brightness-110 -mt-[5rem]"
              />
            </div>

            <div className="flex flex-col items-center justify-center">
              <PixelTitle
                text={"Upgrade your Nest"}
                className={"ty-h1 text-accent-01"}
                color={"#1B1D28"}
              />
              <p className={cn(jersey.className, "text-accent-01 ty-h5")}>
                Are you sure you want to upgrade your nest?
              </p>
            </div>

            {/* Button */}
            <button
              onClick={() => onUpgrade(nest.id ?? "", nest?.level)}
              className="hover:opacity-50 ease-out duration-300"
            >
              <Image
                src={"/button/upgrade-nest/btn-upgrade.png"}
                alt={""}
                height={56}
                width={300}
              />
            </button>
            <button
              onClick={() => {
                setUpgradeNest(false);
                setId("");
              }}
              className="hover:opacity-50 ease-out duration-300"
            >
              <Image
                src={"/button/upgrade-nest/btn-cancel.png"}
                alt={""}
                height={56}
                width={300}
              />
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center justify-start border border-accent-01 bg-dark min-w-[240px]">
        <div className="border border-accent-01 bg-accent-03 self-stretch p-1">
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
            alt={"nest-level"}
            height={32}
            width={32}
          />
        </div>
        <div className="flex justify-between items-center p-2 w-full">
          <h6 className={cn(jersey.className, "ty-h6 text-accent-01")}>
            Lv. {nest.level}
          </h6>

          <button
            disabled={nest.level === 4}
            onClick={() => {
              setUpgradeNest(true);
              setId(nest?.id ?? "");
            }}
            className={cn(
              jersey.className,
              nest.level === 4 ? "hidden" : "block",
              "ty-h6 text-accent-03 underline underline-offset-2"
            )}
          >
            Upgrade
          </button>
        </div>
      </div>
    </>
  );
};

export default UpgradeNest;

"use client";
import { cn, nFormatter } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import StatsCard from "@/components/stats-card";
import PixelTitle from "@/components/pixel-title";
import { useCurrentAccount } from "@mysten/dapp-kit";
import dynamic from "next/dynamic";
import {
  useTotalDucksMinted,
  useUserReferrer,
} from "@/lib/hooks/useContractQuery";
import ReferralSection from "./egg-market/referral-section";

const NoWallet = dynamic(() => import("@/components/game/no-wallet"), {
  loading: () => <p>Loading...</p>,
});

const GameSection = () => {
  const [hovered, setHovered] = useState<number | null>(null);

  const account = useCurrentAccount();
  const { data: totalMinted } = useTotalDucksMinted();
  const { data: currentReferrer } = useUserReferrer();
  const hasReferrerSet =
    currentReferrer !== null && currentReferrer !== undefined;
  const isConnected = !!account;

  const egg_market_stats = [
    { value: totalMinted, name: "Minted NFTs" },
    { value: 0, name: "Burnt $SHTs" },
    { value: 0, name: "$SUI TVL" },
  ];

  const the_nest = [
    { value: 0, name: "Staked Ducks" },
    { value: 0, name: "Burnt $SHTs" },
    { value: 0, name: "Harvested $SHTs" },
  ];

  const rewards = [
    { value: 0, name: "Harvested $SHTs" },
    { value: 0, name: "Burnt $SHTs" },
    { value: 0, name: "Circulating $SHTs" },
  ];

  useEffect(() => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  }, [isConnected]);

  if (!isConnected) return <NoWallet />;

  return (
    <div className="bg-[#1b1d28] min-h-[100dvh] flex justify-center items-center relative">
      {!hasReferrerSet && <ReferralSection />}

      <div
        className="grid grid-cols-3 gap-2 grow"
        onMouseLeave={() => setHovered(null)}
      >
        {/* First Section */}
        <a
          href="/game/the-nest"
          onMouseEnter={() => setHovered(0)}
          className={cn(
            "relative flex flex-col justify-end items-center gap-8 bg-[url('/assets/game/background/bg-image-1.png')] bg-bottom bg-no-repeat bg-cover min-h-[1024px] grow px-16 pb-[8.6rem] transition-opacity duration-300 border-4",
            hovered !== null && hovered !== 0
              ? "opacity-50 border-transparent"
              : "opacity-100 border-transparent hover:border-[#38a576]"
          )}
        >
          <Image
            src={"/assets/game/egg-market/egg-market.png"}
            alt={"egg market"}
            height={355.228}
            width={375.93}
            className="absolute top-[35%] left-1/2 transform -translate-x-1/2 -translate-y-[35%]"
          />
          <div className="flex flex-col items-center justify-center max-w-[352px] gap-8 z-[1]">
            <div className="flex flex-col justify-center items-center">
              <PixelTitle
                text={"Egg Market"}
                className={"ty-h1 text-accent-01"}
                color={"#1b1d28"}
              />
              <p
                className={cn(
                  jersey.className,
                  "ty-h5 text-accent-01 text-center"
                )}
              >
                Mint a Duck NFT and start building your collection.
              </p>
            </div>
            <a
              href="/game/egg-market"
              className="hover:opacity-75 ease-out duration-200"
            >
              <Image
                src={"/assets/game/egg-market/enter-market.png"}
                alt={"enter market"}
                height={62}
                width={184}
              />
            </a>

            <div className="flex items-center gap-2 w-full">
              {egg_market_stats.map((data, index) => (
                <StatsCard
                  key={index}
                  title={data.name}
                  value={nFormatter(data.value, 2)}
                />
              ))}
            </div>
          </div>
        </a>

        {/* Second Section */}
        <a
          href="#"
          onMouseEnter={() => setHovered(1)}
          className={cn(
            "flex flex-col justify-end items-center gap-8 bg-[url('/assets/game/background/bg-image-2.png')] bg-bottom bg-no-repeat bg-cover min-h-[1024px] grow px-16 pb-[8.6rem] transition-opacity duration-300 border-4",
            hovered !== null && hovered !== 1
              ? "opacity-50 border-transparent"
              : "opacity-100 border-transparent hover:border-[#ffa413]"
          )}
        >
          <Image
            src={"/assets/game/the-nest/the-nest.png"}
            alt={"egg market"}
            height={355.228}
            width={375.93}
            className="absolute top-[35%] left-1/2 transform -translate-x-1/2 -translate-y-[35%]"
          />
          <div className="flex flex-col items-center justify-center max-w-[352px] gap-8">
            <div className="flex flex-col justify-center items-center">
              <PixelTitle
                text={"The Nest"}
                className={"ty-h1 text-accent-01"}
                color={"#1b1d28"}
              />
              <p
                className={cn(
                  jersey.className,
                  "ty-h5 text-accent-01 text-center"
                )}
              >
                Stake your Ducks and earn Sweet Hatch Tonic (SHT) over time.
              </p>
            </div>
            <a href="#" className="hover:opacity-75 ease-out duration-200">
              <Image
                src={"/assets/game/the-nest/stake.png"}
                alt={"enter market"}
                height={64.225}
                width={114}
              />
            </a>

            <div className="flex items-center gap-2 w-full">
              {the_nest.map((data, index) => (
                <StatsCard
                  key={index}
                  title={data.name}
                  value={nFormatter(data.value, 2)}
                />
              ))}
            </div>
          </div>
        </a>

        {/* Third Section */}
        <a
          href="#"
          onMouseEnter={() => setHovered(2)}
          className={cn(
            "relative flex flex-col justify-end cursor-pointer items-center gap-8 bg-[url('/assets/game/background/bg-image-3.png')] bg-bottom bg-no-repeat bg-cover min-h-[1024px] grow px-16 pb-[8.6rem] transition-opacity duration-300 border-4",
            hovered !== null && hovered !== 2
              ? "opacity-50 border-transparent"
              : "opacity-100 border-transparent hover:border-[#21e0f1]"
          )}
        >
          <Image
            src={"/assets/game/rewards/rewards.png"}
            alt={"rewards"}
            height={355.228}
            width={375.93}
            className="absolute top-[35%] left-1/2 transform -translate-x-1/2 -translate-y-[35%]"
          />
          <div className="flex flex-col items-center justify-center max-w-[352px] gap-8">
            <div className="flex flex-col justify-center items-center">
              <PixelTitle
                text={"Rewards"}
                className={"ty-h1 text-accent-01"}
                color={"#1b1d28"}
              />
              <p
                className={cn(
                  jersey.className,
                  "ty-h5 text-accent-01 text-center"
                )}
              >
                Track your harvest results and reinvest or withdraw your
                earnings.
              </p>
            </div>
            <a href="#" className="hover:opacity-75 ease-out duration-200">
              <Image
                src={"/assets/game/rewards/check-rewards.png"}
                alt={"check rewards"}
                height={62}
                width={198}
              />
            </a>

            <div className="flex items-center gap-2 w-full">
              {rewards.map((data, index) => (
                <StatsCard
                  key={index}
                  title={"Minted NFTs"}
                  value={nFormatter(data.value, 2)}
                />
              ))}
            </div>
          </div>
        </a>
      </div>
    </div>
  );
};

export default GameSection;

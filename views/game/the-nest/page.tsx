"use client";
import PixelTitle from "@/components/pixel-title";
import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import React from "react";
import Image from "next/image";
import GetNest from "./get-nest";
import dynamic from "next/dynamic";
const NoWallet = dynamic(() => import("@/components/game/no-wallet"), {
  loading: () => <p>Loading...</p>,
});
import { useCurrentAccount } from "@mysten/dapp-kit";

const TheNest = () => {
  const account = useCurrentAccount();
  const isConnected = !!account;

  if (!isConnected) return <NoWallet />;

  return (
    <div className="flex justify-center items-end bg-[url('/assets/game/background/bg-barn.png')] bg-center bg-no-repeat bg-cover min-h-[120dvh] overflow-hidden relative">
      <div className="fixed top-0 left-0 h-full w-full bg-[#000000] opacity-[0.32] z-[4]"></div>

      <Image
        src={"/assets/game/the-nest/hays-below-nest.png"}
        alt={"front-nest"}
        height={500}
        width={1480}
        className="absolute -bottom-[6rem] z-[2] brightness-110 flex  w-full "
        unoptimized
      />
      <Image
        src={"/assets/game/the-nest/left-hays.png"}
        alt={"left-nest"}
        height={500}
        width={1480}
        className="absolute -left-[13.6rem] -bottom-8 z-[1] brightness-110 flex w-full max-w-[1100px]"
        unoptimized
      />
      <Image
        src={"/assets/game/the-nest/right-hays.png"}
        alt={"right-nest"}
        height={500}
        width={1480}
        className="absolute -right-[13.6rem] -bottom-8 z-[1] brightness-110 flex w-full max-w-[1100px]"
        unoptimized
      />

      <div className="flex flex-col items-center justify-start pt-32 relative z-[5]">
        <PixelTitle
          text={"The Nest"}
          className={"ty-h1 text-accent-01"}
          color={"#1b1d28"}
        />
        <p className={cn(jersey.className, "ty-h4 text-accent-01 text-center")}>
          Nest your ducks, grow your flock, and earn the SHT luck.
        </p>
        <GetNest />
      </div>
    </div>
  );
};

export default TheNest;

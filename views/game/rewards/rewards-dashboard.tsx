import React from "react";
import Image from "next/image";
import PixelTitle from "@/components/pixel-title";
import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import RewardsCard from "@/components/game/rewards/rewards-card";

const RewardsDashboard = () => {
  return (
    <div className="flex justify-center items-center">
      <div className="flex flex-col items-start justify-center p-8 max-w-[380px] xl:max-w-[570px]">
        <PixelTitle
          text={"Rewards"}
          className={"text-accent-01 ty-h1"}
          color={"#1b1d28"}
        />
        <p
          className={cn(
            jersey.className,
            "text-[31.25px] font-normal leading-[100%] text-accent-01"
          )}
        >
          Track your earnings, claim rewards, and reinvest to grow your Duck
          dynasty.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 p-4 items-center justify-center">
        <RewardsCard
          title={"Total $SHT Harvested"}
          value={42780000}
          icon={false}
        />
        <RewardsCard
          title={"Total $SHT Burned"}
          value={32510000}
          icon={false}
        />
        <RewardsCard title={"Circulating $SHT"} value={77740000} icon={false} />
        <RewardsCard title={"Current Base Reward"} value={100} icon={true} />
      </div>
      <Image
        src={"/assets/game/rewards/sht-bag.png"}
        alt={"sht-bag"}
        height={214}
        width={214}
        unoptimized
        className="w-full max-w-[214px]"
        draggable={false}
      />
    </div>
  );
};

export default RewardsDashboard;

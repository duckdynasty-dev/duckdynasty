import React from "react";
import Image from "next/image";
import DataCard from "@/components/game/rewards/data-card";
import PixelTitle from "@/components/pixel-title";
import { nFormatter } from "@/lib/utils";

const MyRewards = () => {
  return (
    <div className="relative flex flex-col gap-2 items-center justify-start p-8 min-w-[320px] max-w-[320px] min-h-[654px] max-h-[654px] bg-[url('/assets/game/hud/my-rewards-hud.png')] bg-no-repeat">
      <div className="flex flex-col items-center justify-center -mt-[4rem]">
        <Image
          src={"/assets/game/rewards/chest-of-shit.png"}
          alt={"chest shit"}
          height={196}
          width={196}
          className="aspect-square"
          unoptimized
        />
        <PixelTitle
          text={"My Rewards"}
          className={"ty-h2 text-accent-01 -mt-[3.9rem]"}
          color={"#1b1d28"}
        />
      </div>
      <div className="flex flex-col items-center">
        <DataCard title={"My Lifetime $SHTs"} value={nFormatter(12450, 1)} />
        <DataCard title={"Today’s $SHTs"} value={nFormatter(1200, 1)} />
        <DataCard title={"My Success Rate"} value={65 + "%"} />
        <DataCard title={"Current Ducks Staked"} value={3} />
        <DataCard title={"My Burned $SHTs"} value={nFormatter(4600, 1)} />
        <DataCard title={"Packs Bought"} value={3} />
      </div>
    </div>
  );
};

export default MyRewards;

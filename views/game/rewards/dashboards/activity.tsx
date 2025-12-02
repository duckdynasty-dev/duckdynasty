import React from "react";
import Image from "next/image";
import DataCard from "@/components/game/rewards/data-card";
import PixelTitle from "@/components/pixel-title";
import { nFormatter } from "@/lib/utils";

const Activity = () => {
  return (
    <div className="relative flex flex-col gap-2 items-center justify-start p-8 min-w-[256px] max-w-[256px] min-h-[654px] max-h-[654px] bg-[url('/assets/game/hud/activity-hud.png')] bg-no-repeat">
      <div className="flex flex-col items-center justify-center -mt-[4rem]">
        <Image
          src={"/assets/game/rewards/duck-head.png"}
          alt={"duck head"}
          height={196}
          width={196}
          className="aspect-square"
          unoptimized
        />
        <PixelTitle
          text={"Activity"}
          className={"ty-h2 text-accent-01 -mt-[3.9rem]"}
          color={"#1b1d28"}
        />
      </div>
      <div className="flex flex-col items-center">
        <DataCard
          title={"Active Ducks Harvesting"}
          value={nFormatter(18942, 1)}
        />
        <DataCard title={"Harvest Attempts"} value={nFormatter(84335, 1)} />
        <DataCard title={"Successful Harvests"} value={nFormatter(52165, 1)} />
        <DataCard title={"Global Success Rate"} value={62 + "%"} />
        <DataCard title={"SHT Burned Today"} value={nFormatter(412500, 1)} />
      </div>
    </div>
  );
};

export default Activity;

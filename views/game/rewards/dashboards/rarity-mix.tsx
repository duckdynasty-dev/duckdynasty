import React from "react";
import Image from "next/image";
import PixelTitle from "@/components/pixel-title";
import DataCard from "@/components/game/rewards/data-card";

const RarityMix = () => {
  return (
    <div className="relative flex flex-col items-start justify-start p-8 min-w-[704px] min-h-[256px] max-h-[256px] bg-[url('/assets/game/hud/rarity-mix.png')] bg-no-repeat">
      <Image
        src={"/assets/game/rewards/rarity-cards.png"}
        alt={"rarity cards"}
        height={197}
        width={226}
        className=" w-full max-w-[300px] absolute top-1/2 transform -translate-y-1/2 right-5"
        unoptimized
      />
      <div className="flex flex-col gap-2 items-center justify-center max-w-[406px] w-full">
        <PixelTitle
          text={"Rarity Mix"}
          className={"text-accent-01 ty-h2"}
          color={"#1b1d28"}
        />
        <div className="flex flex-wrap items-center justify-center">
          <DataCard title={"Common Ducks"} value={Number(58) + "%"} />
          <DataCard title={"Queen Ducks"} value={Number(22) + "%"} />
          <DataCard title={"King Ducks"} value={Number(15) + "%"} />
          <DataCard title={"Golden Ducks"} value={Number(5) + "%"} />
        </div>
      </div>
    </div>
  );
};

export default RarityMix;

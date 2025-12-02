import PixelTitle from "@/components/pixel-title";
import { cn, nFormatter } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import React from "react";

interface RewardsData {
  title: string;
  value: number;
  icon: boolean;
}

const RewardsCard = ({ title, value, icon }: RewardsData) => {
  return (
    <div className="flex flex-col justify-center items-end p-2 min-w-[192px]">
      <PixelTitle
        text={nFormatter(value, 2) + `${icon === true ? " $SHT" : ""}`}
        className={"ty-h2 text-accent-01"}
        color={"#1b1d28"}
      />
      <p
        className={cn(
          jersey.className,
          "text-accent-01 font-normal text-[20px] leading-[90%]"
        )}
      >
        {title}
      </p>
    </div>
  );
};

export default RewardsCard;

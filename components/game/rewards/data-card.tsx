/* eslint-disable @typescript-eslint/no-explicit-any */
import PixelTitle from "@/components/pixel-title";
import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import React from "react";

interface RewardsData {
  title: string;
  value: any;
}

const DataCard = ({ title, value }: RewardsData) => {
  return (
    <div className="flex flex-col items-center justify-center max-w-[192px] min-w-[162px] p-2">
      <PixelTitle
        text={value}
        className={"text-accent-01 text-[31.25px] font-normal leading-[100%]"}
        color={"#1b1d28"}
      />
      <p
        className={cn(
          jersey.className,
          "text-[20px] font-normal leading-[90%] text-dark text-center"
        )}
      >
        {title}
      </p>
    </div>
  );
};

export default DataCard;

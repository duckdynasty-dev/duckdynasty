import React from "react";
import PixelDescriptions from "./pixel-description";

interface IStats {
  title: string;
  value: number | string;
}

const StatsCard = ({ value, title }: IStats) => {
  return (
    <div className="flex flex-col items-center justify-center min-w-[112px]">
      <PixelDescriptions
        text={value}
        className={"ty-h4 text-accent-01 text-center"}
        color={"#1b1d28"}
      />

      <PixelDescriptions
        text={title}
        className={"ty-h6 text-accent-01 text-center"}
        color={"#1b1d28"}
      />
    </div>
  );
};

export default StatsCard;

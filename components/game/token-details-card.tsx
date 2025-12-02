import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";

interface TokenDetails {
  sht: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  sui: any;
}

const TokenDetailsCard = ({ sht, sui }: TokenDetails) => {
  return (
    <div className="flex items-center gap-2">
      {sht > 1 && (
        <div className="flex items-center gap-1">
          <Image
            src={"/icon/sht.png"}
            alt={"sht"}
            height={16}
            width={16}
            unoptimized
          />
          <h6
            className={cn(jersey.className, "ty-title md:ty-h6 text-accent-01")}
          >
            {sht}
          </h6>
        </div>
      )}

      {sht > 1 && sui && (
        <h6
          className={cn(jersey.className, "ty-title md:ty-h6 text-accent-01")}
        >
          +
        </h6>
      )}

      {sui && (
        <div className="flex items-center gap-1">
          <Image
            src={"/icon/sui-blue-circle.png"}
            alt={"sht"}
            height={16}
            width={16}
            unoptimized
          />
          <h6
            className={cn(jersey.className, "ty-title md:ty-h6 text-accent-01")}
          >
            {sui}
          </h6>
        </div>
      )}
    </div>
  );
};

export default TokenDetailsCard;

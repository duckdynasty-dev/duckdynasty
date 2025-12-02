import PixelTitle from "@/components/pixel-title";
import React from "react";
import Image from "next/image";
import PixelDescriptions from "@/components/pixel-description";

const Tokenomics = () => {
  const tokenomics = [
    {
      title: "Deflationary",
      descriptions:
        "deflationary through burns, inflationary through gameplay rewards",
      image: "/assets/landing-page/tokenomics/deflationary.png",
    },
    {
      title: "Fair Distribution",
      descriptions:
        "75% for Liquidity & LP Pools, 10% for Marketing & Ecosystem, 7.5% for the Team, 2.5% for Advisors & Partners, and 5% for Treasury Reserve, with team and advisor allocations subject to 2-year linear vesting.",
      image: "/assets/landing-page/tokenomics/distribution.png",
    },
    {
      title: "On-chain",
      descriptions: "Powered by the fast and scalable SUI Network",
      image: "/assets/landing-page/tokenomics/on-chain.png",
    },
    {
      title: "Earn-to-Play",
      descriptions:
        "No new mints — SHT enters circulation via harvesting only.",
      image: "/assets/landing-page/tokenomics/earn-to-play.png",
    },
  ];

  return (
    <div className="flex justify-center items-center py-16 lg:p-16">
      <div className="flex flex-col lg:flex-row items-center justify-center lg:items-start lg:justify-start max-w-[1200px] grow">
        <PixelTitle
          text={"Tokenomics at a Glance"}
          className="text-accent-01 font-normal leading-[80%] ty-h3 md:ty-h1 lg:ty-display max-w-[515px]"
          color={"#1b1d28"}
        />

        <div className="flex flex-col items-center justify-center lg:items-start lg:justify-start gap-4 p-4">
          {tokenomics.map((data, index) => {
            return (
              <div
                key={index}
                className="p-4 flex flex-col items-center justify-center md:flex-row md:items-start md:justify-start gap-4 max-w-[669px]"
              >
                <Image
                  src={data.image}
                  alt={data.title}
                  height={168}
                  width={168}
                  unoptimized
                />

                <div className="flex flex-col gap-2 items-center lg:items-start">
                  <PixelTitle
                    text={data.title}
                    className="text-accent-01 font-normal leading-[80%] ty-h3 md:ty-h1 text-center lg:text-left"
                    color={"#1b1d28"}
                  />
                  <PixelDescriptions
                    text={data.descriptions}
                    className={
                      "text-accent-01 text-[32px] leading-[80%] font-normal text-center lg:text-left"
                    }
                    color={"#1b1d28"}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Tokenomics;

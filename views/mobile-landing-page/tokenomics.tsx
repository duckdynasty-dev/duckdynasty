import React from "react";
import Image from "next/image";
import PixelTitleMobile from "@/components/mobile/pixel-title";
import PixelDescriptionsMobile from "@/components/mobile/pixel-description-mobile";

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
    <div
      id="tokenomics-section"
      className="flex justify-center items-center pt-8"
    >
      <div className="flex flex-col items-start justify-start max-w-[400px] grow gap-4">
        <PixelTitleMobile
          text={"Tokenomics at a Glance"}
          className="text-accent-01 ty-h2 leading-[80%]"
          color={"#1b1d28"}
          drop_shadow={"3px"}
        />

        <div className="flex flex-col items-start justify-start gap-4">
          {tokenomics.map((data, index) => {
            return (
              <div
                key={index}
                className="flex flex-row items-start justify-start gap-4"
              >
                <Image
                  src={data.image}
                  alt={data.title}
                  height={84}
                  width={84}
                  unoptimized
                />

                <div className="flex flex-col items-start gap-1 py-1">
                  <PixelTitleMobile
                    text={data.title}
                    className="text-accent-01 ty-h4 leading-[80%]"
                    color={"#1b1d28"}
                    drop_shadow={"3px"}
                  />
                  <PixelDescriptionsMobile
                    text={data.descriptions}
                    className={"text-accent-01 ty-title"}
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

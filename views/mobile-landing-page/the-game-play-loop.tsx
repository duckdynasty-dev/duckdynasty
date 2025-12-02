import React from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import PixelTitleMobile from "@/components/mobile/pixel-title";
import PixelDescriptionsMobile from "@/components/mobile/pixel-description-mobile";
const NineSlicePanel = dynamic(() => import("@/components/nine-slice-panel"), {
  ssr: false,
});

const TheGamePlayLoop = () => {
  const gameplay = [
    {
      name: "Hatch",
      descriptions: "Duck NFTs from randomized Egg Packs (Common to Golden)",
      image: "/assets/landing-page/gameplay-loop/hatch.png",
    },
    {
      name: "Nest",
      descriptions: "up to 5 Ducks to earn Sweet Hatch Tonic (SHT)",
      image: "/assets/landing-page/gameplay-loop/nest.png",
    },
    {
      name: "Harvest",
      descriptions: "based on each Duck’s rarity and luck stat",
      image: "/assets/landing-page/gameplay-loop/harvest.png",
    },
    {
      name: "Reinvest",
      descriptions: "your SHT to hatch rarer Ducks or upgrade your Nest",
      image: "/assets/landing-page/gameplay-loop/reinvest.png",
    },
  ];

  return (
    <div
      id="gameplay-section"
      className="flex justify-center items-center pt-8 px-4 relative z-[3] min-h-[100dvh]"
    >
      <div className="flex flex-col gap-4 items-center justify-center max-w-[400px]">
        <div className="flex flex-col gap-2 items-center justify-center">
          {/* 1️⃣ Title */}
          <div className="flex justify-center items-center">
            <PixelTitleMobile
              text="The Gameplay Loop"
              className="text-accent-01 font-normal leading-[80%] ty-h3 px-1"
              color={"#1b1d28"}
              drop_shadow={"3px"}
            />
          </div>

          <div className="grid grid-cols-2 items-center justify-center">
            {gameplay.map((data, index) => (
              <div
                key={index}
                className="flex flex-col gap-2 items-center justify-start p-2 self-stretch"
              >
                <Image
                  src={data.image}
                  alt={data.name}
                  height={64}
                  width={64}
                  unoptimized
                />
                <PixelTitleMobile
                  text={data.name}
                  className="text-accent-01 ty-h4 text-center"
                  color={"#1b1d28"}
                  drop_shadow={"3px"}
                />
                <PixelDescriptionsMobile
                  text={data.descriptions}
                  className="ty-title text-accent-01 text-center"
                  color={"#1b1d28"}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center items-center grow w-full">
          <NineSlicePanel
            className="min-h-[385px] relative flex flex-col lg:flex-row items-start lg:items-center gap-8 pt-8 lg:py-0 max-w-[280px]"
            corners={{
              bg1Image: "/hud/dark-blue/b1.png",
              bg3Image: "/hud/dark-blue/b3.png",
              bg7Image: "/hud/dark-blue/b7.png",
              bg9Image: "/hud/dark-blue/b9.png",
            }}
            edges={{
              bg2Image: "/hud/dark-blue/b2.png",
              bg4Image: "/hud/dark-blue/b4.png",
              bg6Image: "/hud/dark-blue/b6.png",
              bg8Image: "/hud/dark-blue/b8.png",
            }}
            bg5Image={"/hud/dark-blue/b5.png"}
          >
            <div className="flex flex-col gap-2 items-center justify-center px-4">
              <Image
                src="/assets/landing-page/mobile/sht-token.png"
                alt="sht"
                height={158.203}
                width={158.203}
                unoptimized
                className="relative"
              />

              <PixelTitleMobile
                text="Sweet Hatch Tonic (SHT)"
                className="text-accent-01 ty-h5 text-center"
                color={"#1b1d28"}
                drop_shadow={"4px"}
              />
              <PixelDescriptionsMobile
                text="is the in-game utility token — used to mint Ducks, upgrade Nests, and more. All SHT used is permanently burned."
                className="ty-title text-accent-01 text-center"
                color={"#1b1d28"}
              />
            </div>
          </NineSlicePanel>
        </div>
      </div>
    </div>
  );
};

export default TheGamePlayLoop;

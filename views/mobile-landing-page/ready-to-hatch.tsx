import React from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import PixelTitleMobile from "@/components/mobile/pixel-title";
import PixelDescriptionsMobile from "@/components/mobile/pixel-description-mobile";
const NineSlicePanel = dynamic(() => import("@/components/nine-slice-panel"), {
  ssr: false,
});

const ReadyToHatch = () => {
  return (
    <div className="flex justify-center items-center pt-8 px-4">
      <div className="flex flex-col gap-4 items-center justify-center max-w-[400px]">
        <div className="flex justify-center items-center grow w-full">
          <NineSlicePanel
            className="min-h-[500px] relative flex flex-col lg:flex-row items-start lg:items-center gap-8 pt-8 lg:py-0 min-w-[300px]"
            corners={{
              bg1Image: "/hud/dark-brown/br1.png",
              bg3Image: "/hud/dark-brown/br3.png",
              bg7Image: "/hud/dark-brown/br7.png",
              bg9Image: "/hud/dark-brown/br9.png",
            }}
            edges={{
              bg2Image: "/hud/dark-brown/br2.png",
              bg4Image: "/hud/dark-brown/br4.png",
              bg6Image: "/hud/dark-brown/br6.png",
              bg8Image: "/hud/dark-brown/br8.png",
            }}
            bg5Image={"/hud/dark-brown/br5.png"}
          >
            <div className="flex flex-col gap-2 items-center justify-center px-4">
              <Image
                src={"/assets/landing-page/hatch/first-hatch.png"}
                alt={"hatch"}
                height={215}
                width={215}
                unoptimized
                className="w-full max-w-[170px] -ml-[2rem]"
              />

              <div className="flex flex-col gap-[30px] items-center justify-center">
                <div className="flex flex-col gap-[7.5px] items-center justify-center">
                  <PixelTitleMobile
                    text="Ready to Hatch Your First Duck?"
                    className="text-accent-01 ty-h4 text-center"
                    color={"#1b1d28"}
                    drop_shadow={"4px"}
                  />
                  <PixelDescriptionsMobile
                    text="is the in-game utility token — used to mint Ducks, upgrade Nests, and more. All SHT used is permanently burned."
                    className="ty-title text-accent-01 text-center"
                    color={"#1b1d28"}
                  />
                </div>

                <Image
                  src={"/assets/landing-page/hero-section/play-now.png"}
                  alt={"duck"}
                  height={45}
                  width={77.5}
                  unoptimized
                  draggable={false}
                  className="w-full max-w-[77.5px]"
                />
              </div>
            </div>
          </NineSlicePanel>
        </div>
      </div>
    </div>
  );
};

export default ReadyToHatch;

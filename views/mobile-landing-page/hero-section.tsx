import React from "react";
import Image from "next/image";
import { cn, nFormatter } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import PixelTitleMobile from "@/components/mobile/pixel-title";
import PixelDescriptionsMobile from "@/components/mobile/pixel-description-mobile";

const HeroSection = () => {
  const duck_data = [
    { name: "Total $SHT Harvested", value: 0, isDollarSign: false },
    { name: "Total $SHT Burned", value: 0, isDollarSign: false },
    { name: "Circulating $SHT", value: 0, isDollarSign: false },
    { name: "Total $SUI TVL", value: 0, isDollarSign: true },
  ];

  return (
    <div
      id="home-section"
      className="flex justify-center items-center relative pb-8 px-4 z-[3]"
    >
      <Image
        src={"/assets/landing-page/mobile/cloud-back.png"}
        alt={"cloud back"}
        height={335.017}
        width={836.453}
        unoptimized
        className="w-full fixed bottom-0 -z-[1]"
      />
      <Image
        src={"/assets/landing-page/mobile/cloud-fore.png"}
        alt={"cloud fore"}
        height={335.017}
        width={836.453}
        unoptimized
        className="w-full fixed bottom-0 -z-[1]"
      />
      <Image
        src={"/assets/landing-page/mobile/small-cloud.png"}
        alt={"small cloud"}
        height={111.963}
        width={231.331}
        unoptimized
        className="w-full fixed top-0 left-0 -z-[1] max-w-[150px]"
      />
      <Image
        src={"/assets/landing-page/mobile/cloud-2.png"}
        alt={"small cloud"}
        height={111.963}
        width={231.331}
        unoptimized
        className="w-full fixed top-0 right-0 -z-[1] max-w-[150px]"
      />

      <div className="flex flex-col py-8 gap-5 items-center justify-center max-w-[400px] relative z-[4]">
        <div className="duck-bob">
          <Image
            src={"/assets/landing-page/hero-section/duck.png"}
            alt="duck"
            height={80}
            width={80}
            priority
            unoptimized
            draggable={false}
            className="block w-[80px] h-auto select-none"
          />
        </div>

        <div className="flex flex-col gap-2 items-center justify-center">
          <div className="flex flex-col items-center justify-center">
            <div className="flex justify-center items-center bg-dark py-1 px-2">
              <h6 className={cn(jersey.className, "ty-title text-accent-01")}>
                SUI’s First
              </h6>
            </div>

            <PixelTitleMobile
              text={"Quack to Earn"}
              className={"ty-h1 text-accent-01"}
              color={"#1B1D28"}
              drop_shadow={"3px"}
            />
          </div>

          <PixelDescriptionsMobile
            text={
              "Collect rare Ducks, stake them in Nests, and earn Sweet Hatch Tonic (SHT) in the ultimate casual Play-to-Earn idle game."
            }
            className={"text-accent-01 text-center ty-h5"}
            color={"#1B1D28"}
          />
        </div>

        <div className="grid grid-cols-2 items-center justify-center">
          {duck_data.map((data, index) => (
            <div
              key={index}
              className={cn("flex flex-col items-center justify-center p-2")}
            >
              <PixelTitleMobile
                text={nFormatter(data.value, 2)}
                className="text-accent-01 ty-h4"
                color={"#1b1d28"}
                drop_shadow={"1px"}
              />
              <p
                className={cn(
                  jersey.className,
                  "ty-h6 text-dark leading-[120%]"
                )}
              >
                {data.name}
              </p>
            </div>
          ))}
        </div>

        <a href="/game">
          <Image
            src="/assets/landing-page/hero-section/play-now.png"
            alt="Play now"
            height={86}
            width={148}
            unoptimized
            draggable={false}
            className="w-full max-w-[100px]"
          />
        </a>
      </div>
    </div>
  );
};

export default HeroSection;

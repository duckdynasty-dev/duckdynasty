import React from "react";
import Image from "next/image";
import PixelTitleMobile from "@/components/mobile/pixel-title";

const JoinNow = () => {
  return (
    <div className="flex justify-center items-center">
      <div className="flex flex-col gap-5 items-center justify-center max-w-[400px] grow">
        <Image
          src={"/assets/landing-page/join-community/join-community.png"}
          alt={"join community"}
          height={425}
          width={734}
          className="w-full"
        />

        <div className="flex flex-col gap-5 items-center justify-center max-w-[626px]">
          <div className="flex justify-center items-center">
            <PixelTitleMobile
              text={"Join our community of duck collectors and earners."}
              className={"text-accent-01 ty-h4 leading-[80%] text-center"}
              color={"#1b1d28"}
              drop_shadow={"4px"}
            />
          </div>

          <div className="flex justify-center items-center">
            <a href="https://discord.gg/ZqcFrzgV" target="_blank">
              <Image
                src={"/assets/landing-page/join-community/join-now.png"}
                alt={"join now"}
                height={45}
                width={77.5}
                unoptimized
                draggable={false}
                className="w-full max-w-[77.5px]"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JoinNow;

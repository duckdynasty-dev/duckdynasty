/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import PixelDescriptions from "../pixel-description";
import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";

const Footer = ({ ref }: any) => {
  const nav = [
    {
      name: "Home",
      offset: 0.2,
    },
    {
      name: "About",
      offset: 0.2,
    },
    {
      name: "Gameplay",
      offset: 0.2,
    },
    {
      name: "NFT Rewards",
      offset: 0.2,
    },
    {
      name: "Tokenomics",
      offset: 0.2,
    },
  ];

  // const nav_right = [
  //   {
  //     name: "Privacy Policy",
  //     link: "#",
  //   },
  //   {
  //     name: "Terms and Conditions",
  //     link: "#",
  //   },
  //   {
  //     name: "How to play",
  //     link: "#",
  //   },
  // ];

  return (
    <div className="flex justify-center items-center p-8">
      <div className="flex flex-col gap-8 items-center justify-center max-w-[1312px] grow">
        <div className="flex flex-wrap gap-2 items-center justify-center">
          <PixelDescriptions
            text={"Duck"}
            className={"text-white ty-h5"}
            color={"#1b1d28"}
          />
          <PixelDescriptions
            text={"Dynasty"}
            className={"text-blue-02 ty-h5"}
            color={"#1b1d28"}
          />
        </div>

        <div className="flex flex-wrap justify-center items-center gap-2">
          {nav.map((data, index) => {
            return (
              <button
                key={index}
                onClick={() => ref?.current?.scrollTo(data.offset)}
                className={cn(
                  jersey.className,
                  "ty-descriptions text-accent-01 py-1 px-3"
                )}
              >
                {data.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Footer;

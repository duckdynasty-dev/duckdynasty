"use client";
import React from "react";
import PixelDescriptions from "../pixel-description";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ConnectWallet from "./connect-wallet";
import Image from "next/image";

const Navbar = () => {
  const pathname = usePathname();

  const nav = [
    {
      name: "Home",
      link: "/game",
    },
    {
      name: "Egg Market",
      link: "/game/egg-market",
    },
    {
      name: "The Nest",
      link: "/game/the-nest",
    },
    {
      name: "Rewards",
      link: "/game/rewards",
    },
  ];

  const nav_right = [
    {
      name: "disclaimer",
      link: "/disclaimer",
    },
    {
      name: "referral",
      link: "/referral",
    },
  ];

  return (
    <div className="fixed top-0 left-0 w-full flex justify-center items-center p-8 z-[99999] bg-[linear-gradient(180deg,rgba(27,29,40,0.80)_0%,rgba(27,29,40,0.80)_40%,rgba(27,29,40,0.60)_40%,rgba(27,29,40,0.60)_75%,rgba(27,29,40,0.30)_75%,rgba(27,29,40,0.30)_90%,rgba(27,29,40,0.20)_90%,rgba(27,29,40,0.20)_90%,rgba(27,29,40,0.00)_100%)]">
      <div className="flex flex-row justify-between items-center max-w-[1200px] w-full gap-4">
        <div className="flex items-center gap-8">
          <a href="/" className="flex items-center justify-center">
            <Image
              src={"/icon/duckdynasty.png"}
              alt={"duck dynasty"}
              height={48}
              width={72.427}
            />
          </a>
          {nav.map((data, index) => {
            return (
              <Link href={data.link} key={index} className="p-2">
                <PixelDescriptions
                  text={data.name}
                  className={`${
                    pathname === data.link
                      ? "text-accent-03"
                      : "text-accent-01 hover:text-accent-03"
                  } ty-h6 ease-out duration-300`}
                  color={"#1b1d28"}
                />
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-8">
          <div className="flex items-center gap-4">
            {nav_right.map((data, index) => {
              return (
                <Link href={data.link} key={index} className="p-2">
                  <PixelDescriptions
                    text={data.name}
                    className={`${
                      pathname === data.link
                        ? "text-accent-03"
                        : "text-accent-01 hover:text-accent-03"
                    } ty-h6 ease-out duration-300 capitalize`}
                    color={"#1b1d28"}
                  />
                </Link>
              );
            })}
          </div>

          <Image src={"/icon/sound.png"} alt={"sound"} height={24} width={24} />
          <ConnectWallet />
        </div>
      </div>
    </div>
  );
};

export default Navbar;

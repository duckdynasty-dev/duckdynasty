"use client";

import React, { useEffect, useRef, useState } from "react";
import PixelDescriptions from "../pixel-description";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ConnectWallet from "./connect-wallet";
import Image from "next/image";
import PixelVolumeSlider from "@/components/game/PixelVolumeSlider";

const Navbar = () => {
  const pathname = usePathname();

  const [openVolume, setOpenVolume] = useState(false);

  // 🔊 Track volume from slider
  const [navVolume, setNavVolume] = useState(0.5);

  const volRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (volRef.current && !volRef.current.contains(e.target as Node)) {
        setOpenVolume(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const nav = [{ name: "Egg Market", link: "/game/egg-market" }];

  const nav_right = [
    { name: "disclaimer", link: "/disclaimer" },
    { name: "referral", link: "/referral" },
  ];

  return (
    <div className="flex fixed top-0 left-0 w-full justify-center items-center p-4 md:p-8 z-[99999] bg-[linear-gradient(180deg,rgba(27,29,40,0.80)_0%,rgba(27,29,40,0.80)_40%,rgba(27,29,40,0.60)_40%,rgba(27,29,40,0.60)_75%,rgba(27,29,40,0.30)_75%,rgba(27,29,40,0.30)_90%,rgba(27,29,40,0.20)_90%,rgba(27,29,40,0.20)_90%,rgba(27,29,40,0.00)_100%)]">
      <div className="flex flex-row justify-between items-center max-w-[1200px] w-full gap-4">
        {/* LEFT */}
        <div className="flex items-center gap-8">
          <a href="/game">
            <Image
              src={"/icon/duckdynasty.png"}
              alt={"duck dynasty"}
              height={48}
              width={72.427}
            />
          </a>

          {nav.map((data, index) => (
            <Link href={data.link} key={index} className="p-2">
              <PixelDescriptions
                text={data.name}
                className={`${
                  pathname === data.link
                    ? "text-accent-03"
                    : "text-accent-01 hover:text-accent-03"
                } ty-titles md:ty-h6 ease-out duration-300`}
                color={"#1b1d28"}
              />
            </Link>
          ))}
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-2 md:gap-8">
          {/* Right nav links */}
          <div className="hidden md:flex items-center md:gap-4">
            {nav_right.map((data, index) => (
              <Link href={data.link} key={index} className="p-2">
                <PixelDescriptions
                  text={data.name}
                  className={`${
                    pathname === data.link
                      ? "text-accent-03"
                      : "text-accent-01 hover:text-accent-03"
                  } ty-title md:ty-h6 capitalize`}
                  color={"#1b1d28"}
                />
              </Link>
            ))}
          </div>

          {/* 🔊 Volume dropdown */}
          <div ref={volRef} className="relative">
            <div
              className="cursor-pointer p-2"
              onClick={() => setOpenVolume((prev) => !prev)}
            >
              <Image
                src={
                  navVolume <= 0
                    ? "/icon/volume-off.png"
                    : "/icon/volume-on.png"
                }
                alt="sound"
                width={24}
                height={24}
              />
            </div>

            {/* DROPDOWN SLIDER */}
            <div
              className={`
                absolute left-1/2 -translate-x-1/2 mt-2 z-[999999]
                transition-all duration-200
                ${
                  openVolume
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-2 pointer-events-none"
                }
              `}
            >
              <PixelVolumeSlider onVolumeChange={(v) => setNavVolume(v)} />
            </div>
          </div>

          <ConnectWallet />
        </div>
      </div>
    </div>
  );
};

export default Navbar;

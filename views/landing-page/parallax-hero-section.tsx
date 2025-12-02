/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useRef, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Parallax, ParallaxLayer } from "@react-spring/parallax";
import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import PixelDescriptions from "@/components/pixel-description";
import { NavWithSlider } from "@/components/landing-page/nav-with-slider";
import HeroSection from "./hero-section";
import WhatIsDuckDynasty from "./what-is-duck-dynasty";
import TheGamePlayLoop from "./gameplay-loop";
import RaritiesAndRewards from "./rarities-and-rewards";
import Tokenomics from "./tokenomics";
import JoinNow from "./join-now";
import ReadyToHatch from "./ready-to-hatch";
import Image from "next/image";
import PixelButton from "@/components/pixel-button";
import { useRouter } from "next/navigation";
import DisclaimerSection from "../game/disclaimer-section";
import ReferralSection from "../game/referral-section";

/* ----------------------------- NAVBAR COMPONENT ----------------------------- */
const Navbar: React.FC<{
  nav: { name: string; offset: number }[];
  activeIndex: number;
  onJump: (offset: number) => void;
  scrollY: number; // 👈 scroll value from Parallax container
}> = ({ nav, activeIndex, onJump, scrollY }) => {
  const router = useRouter();
  const navright = [
    {
      name: "Gitbook",
      link: "https://duck-dynasty.gitbook.io/duck-dynasty-quack-to-earn",
    },
  ];
  const [isDisclaimer, setIsDisclaimer] = useState(false);
  const [isReferral, setIsReferral] = useState(false);

  // 👇 smooth fade between transparent → gradient (0.0–0.3 scroll range)
  const opacity = Math.min(1, scrollY / 0.3);

  return (
    <>
      {isDisclaimer && <DisclaimerSection setDisclaimer={setIsDisclaimer} />}
      {isReferral && <ReferralSection setReferral={setIsReferral} />}

      <div
        className={cn(
          "fixed top-0 left-0 right-0 z-[999999] lg:flex hidden duration-500 ease-out transition-all"
        )}
        style={{
          background: opacity
            ? `linear-gradient(180deg,
                rgba(27,29,40,${0.8 * opacity}) 0%,
                rgba(27,29,40,${0.8 * opacity}) 40%,
                rgba(27,29,40,${0.6 * opacity}) 40%,
                rgba(27,29,40,${0.6 * opacity}) 75%,
                rgba(27,29,40,${0.3 * opacity}) 75%,
                rgba(27,29,40,${0.3 * opacity}) 90%,
                rgba(27,29,40,${0.2 * opacity}) 90%,
                rgba(27,29,40,${0.0}) 100%)`
            : "transparent",
          transition: "background 0.4s ease-in-out",
        }}
      >
        <div className="w-full flex justify-center items-center">
          <div className="flex flex-wrap justify-between items-center py-8 max-w-[1440px] px-8 grow bg-transparent">
            {/* Logo + Nav */}
            <div className="flex flex-wrap gap-4 items-center justify-center">
              <Image
                src={"/icon/duckdynasty.png"}
                alt={"duck dynasty"}
                height={48}
                width={72.427}
              />

              <NavWithSlider
                nav={nav}
                activeIndex={activeIndex}
                onJump={onJump}
                // setIsReferral={setIsReferral}
                // setIsDisclaimer={setIsDisclaimer}
              />
            </div>

            {/* Right side buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setIsDisclaimer(!isDisclaimer)}
                className="flex items-center gap-2 py-1 px-3"
              >
                <PixelDescriptions
                  text={"Disclaimer"}
                  className={"text-accent-01 ty-title xl:ty-h6"}
                  color={"#1b1d28"}
                />
              </button>
              <button
                onClick={() => setIsReferral(!isReferral)}
                className="flex items-center gap-2 py-1 px-3"
              >
                <PixelDescriptions
                  text={"Referral"}
                  className={"text-accent-01 ty-title xl:ty-h6"}
                  color={"#1b1d28"}
                />
              </button>

              {navright.map((data, index) => (
                <a
                  href={data.link}
                  onClick={() => {
                    setIsDisclaimer(false);
                    setIsReferral(false);
                  }}
                  key={index}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 py-1 px-3"
                >
                  <PixelDescriptions
                    text={data.name}
                    className={"text-accent-01 ty-title xl:ty-h6"}
                    color={"#1b1d28"}
                  />
                  {data.name === "Gitbook" && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M11.6667 4.33333L4 12"
                        stroke="#FFFBF9"
                        strokeWidth="2"
                        strokeLinecap="square"
                      />
                      <path
                        d="M5.3335 4H12.0002V10.6667"
                        stroke="#FFFBF9"
                        strokeWidth="2"
                        strokeLinecap="square"
                      />
                    </svg>
                  )}
                </a>
              ))}

              <PixelButton
                label={"Start Game"}
                onClick={() => router.push("/game")}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

/* --------------------------- PARALLAX HERO SECTION --------------------------- */
const ParallaxHeroSection = () => {
  const ref = useRef<any>(null);

  const nav = [
    { name: "Home", offset: 0 },
    { name: "About", offset: 0.5 },
    { name: "Gameplay", offset: 1.3 },
    { name: "NFT Rewards", offset: 2.35 },
    { name: "Tokenomics", offset: 3.11 },
    { name: "Community", offset: 3.75 },
    { name: "", offset: 4.0 },
  ];

  const nav_right = [
    {
      name: "Gitbook",
      link: "https://duck-dynasty.gitbook.io/duck-dynasty-quack-to-earn",
    },
    {
      name: "Terms of Service",
      link: "https://duck-dynasty.gitbook.io/duck-dynasty-quack-to-earn/terms/terms-of-service-tos",
    },
    {
      name: "Privacy Policy",
      link: "https://duck-dynasty.gitbook.io/duck-dynasty-quack-to-earn/terms/privacy-policy",
    },
    { name: "Community Discord", link: "#" },
    { name: "Twitter / X", link: "https://x.com/DuckDynastySui" },
  ];

  const [rawPage, setRawPage] = useState(0);

  useEffect(() => {
    const el: HTMLElement | undefined = ref.current?.container?.current;
    if (!el) return;

    const onScroll = () => {
      const h = el.clientHeight || 1;
      setRawPage(el.scrollTop / h);
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const activeIndex = useMemo(() => {
    if (!nav.length) return 0;
    let closestIdx = 0;
    let min = Number.POSITIVE_INFINITY;
    nav.forEach((s, i) => {
      const d = Math.abs(rawPage - s.offset);
      if (d < min) {
        min = d;
        closestIdx = i;
      }
    });
    return closestIdx;
  }, [rawPage, nav]);

  const onJump = (offset: number) => ref?.current?.scrollTo(offset);

  return (
    <div className="hidden lg:block">
      {/* Navbar rendered OUTSIDE Parallax via portal */}
      {typeof window !== "undefined" &&
        createPortal(
          <Navbar
            nav={nav}
            activeIndex={activeIndex}
            onJump={onJump}
            scrollY={rawPage}
          />,
          document.body
        )}

      <Parallax
        pages={5.85}
        ref={ref}
        className="relative overflow-hidden bg-[#21b5e9]"
      >
        {/* 🦆 Duck animation */}
        <ParallaxLayer
          sticky={{ start: 0, end: 0.3 }}
          className="pointer-events-none -z-[1]"
        >
          <div
            className="duck-patrol"
            style={
              {
                "--planeW": "320px",
                "--dur": "7s",
                "--bobDur": "2.8s",
                "--amp": "18px",
                "--top": "30%",
              } as React.CSSProperties
            }
          >
            <div className="duck-bob">
              <Image
                src={"/assets/landing-page/hero-section/duck.png"}
                alt="duck"
                height={320}
                width={320}
                priority
                unoptimized
                draggable={false}
                className="block w-[320px] h-auto select-none"
              />
            </div>
          </div>
        </ParallaxLayer>

        {/* Sections */}
        <ParallaxLayer
          offset={0.1}
          speed={2}
          factor={1}
          className="relative z-[10]"
        >
          <HeroSection />
        </ParallaxLayer>

        <ParallaxLayer
          offset={0.98}
          speed={1}
          factor={1}
          className="relative z-[10]"
        >
          <WhatIsDuckDynasty />
        </ParallaxLayer>

        <ParallaxLayer
          offset={1.6}
          speed={1}
          factor={1}
          className="relative z-[10]"
        >
          <TheGamePlayLoop />
        </ParallaxLayer>

        <ParallaxLayer
          offset={2.8}
          speed={1}
          factor={1}
          className="relative z-[10]"
        >
          <RaritiesAndRewards />
        </ParallaxLayer>

        <ParallaxLayer
          offset={3.4}
          speed={2.5}
          factor={1}
          className="relative z-[10]"
        >
          <Tokenomics />
        </ParallaxLayer>

        <ParallaxLayer
          offset={3.99}
          speed={0.6}
          factor={0.5}
          className="relative z-[10] mt-[14rem]"
        >
          <JoinNow />
        </ParallaxLayer>

        <ParallaxLayer
          offset={4.99}
          speed={0.4}
          factor={2}
          className="relative z-[10]"
        >
          <ReadyToHatch />
        </ParallaxLayer>

        {/* Footer */}
        <ParallaxLayer
          offset={5.5}
          speed={0.4}
          factor={2}
          className="relative z-[10]"
        >
          <div className="flex justify-center items-center p-8">
            <div className="flex flex-col items-center justify-center max-w-[1312px] grow">
              <div className="flex flex-wrap gap-4 items-center justify-center p-4 max-w-[262px]">
                <Image
                  src={"/icon/duckdynasty.png"}
                  alt={"duck dynasty"}
                  height={80}
                  width={144.854}
                  unoptimized
                  className="w-full max-w-[144.854px]"
                />

                <p
                  className={cn(
                    jersey.className,
                    "text-accent-01 text-base font-normal text-center"
                  )}
                >
                  © 2025 Duck Dynasty. All rights reserved. Built with love (and
                  feathers) on Sui.
                </p>
              </div>
              <div className="flex items-center gap-2">
                {nav_right.map((data, index) => (
                  <a
                    target="_blank"
                    href={data.link}
                    key={index}
                    className={cn(
                      jersey.className,
                      "flex items-center gap-1 px-3 py-1 text-base text-accent-01 hover:opacity-100 opacity-50"
                    )}
                  >
                    <h1>{data.name}</h1>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M11.6667 4.33331L4 12"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="square"
                      />
                      <path
                        d="M5.33203 4H11.9987V10.6667"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="square"
                      />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </ParallaxLayer>

        {/* Background Layers */}
        <ParallaxLayer
          offset={3}
          speed={0.5}
          factor={4.4}
          className="-z-[1] pointer-events-none bg-center"
          style={{
            backgroundImage: `url(/assets/landing-page/background/underground-rock.png)`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
          }}
        />

        <ParallaxLayer
          sticky={{ start: 0, end: 3 }}
          className="-z-[2] pointer-events-none bg-center -mt-5"
          style={{
            backgroundImage: `url(/assets/landing-page/background/small-cloud.png)`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "left center",
          }}
        />

        <ParallaxLayer
          sticky={{ start: 0.1, end: 1.3 }}
          className="-z-[2] pointer-events-none bg-center"
          style={{
            backgroundImage: `url(/assets/landing-page/background/cloud-2.png)`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right center",
          }}
        />

        <ParallaxLayer
          sticky={{ start: 1.8, end: 3.3 }}
          className="-z-[3] pointer-events-none bg-center"
          style={{
            backgroundImage: `url(/assets/landing-page/background/cloud-front.png)`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right center",
            backgroundSize: "cover",
          }}
        />

        <ParallaxLayer
          sticky={{ start: 0.5, end: 3.3 }}
          className="-z-[4] pointer-events-none bg-center"
          style={{
            backgroundImage: `url(/assets/landing-page/background/cloud-back.png)`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right center",
            backgroundSize: "cover",
          }}
        />
      </Parallax>
    </div>
  );
};

export default ParallaxHeroSection;

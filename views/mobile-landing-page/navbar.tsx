"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import { usePathname, useRouter } from "next/navigation";
import PixelTitleMobile from "@/components/mobile/pixel-title";
import { scroller } from "react-scroll";
import PixelButton from "@/components/pixel-button";
import DisclaimerSection from "../game/disclaimer-section";
import ReferralSection from "../game/referral-section";
import { useScrollPosition } from "@/lib/hooks/useScrollPosition";

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home-section");
  const pathname = usePathname();
  const router = useRouter();

  const [isDisclaimer, setIsDisclaimer] = useState(false);
  const [isReferral, setIsReferral] = useState(false);

  const navigation = [
    { name: "Home", link: "home-section" },
    { name: "About", link: "about-section" },
    { name: "Gameplay", link: "gameplay-section" },
    { name: "NFT Rewards", link: "nft-rewards" },
    { name: "Tokenomics", link: "tokenomics-section" },
    {
      name: "Gitbook",
      path: "https://duck-dynasty.gitbook.io/duck-dynasty-quack-to-earn",
    },
  ];

  const { scrollPosition } = useScrollPosition();

  // 🟢 Smooth fade: map scrollPosition (0–150px) to 0–1 opacity
  const fadeProgress = Math.min(1, scrollPosition / 150);

  const handleScrollTo = (id: string) => {
    scroller.scrollTo(id, {
      duration: 600,
      delay: 0,
      smooth: "easeInOutQuart",
      offset: -80,
    });
    setNav(false);
    setActiveSection(id);
  };

  // 🟡 Scrollspy logic
  useEffect(() => {
    const sections = navigation
      .filter((n) => n.link)
      .map((n) => document.getElementById(n.link!))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {isDisclaimer && <DisclaimerSection setDisclaimer={setIsDisclaimer} />}
      {isReferral && <ReferralSection setReferral={setIsReferral} />}

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed top-0 left-0 w-full h-full bg-black/50 backdrop-blur-sm ease-out duration-300 flex flex-col gap-2 justify-center items-center z-[9999999]",
          !nav ? "opacity-0 pointer-events-none" : "opacity-100 py-16"
        )}
      >
        {navigation.map((data, index) => {
          if (data.link) {
            const isActive = activeSection === data.link;
            return (
              <button
                key={index}
                onClick={() => handleScrollTo(data.link!)}
                className={cn(
                  jersey.className,
                  "ty-h6 py-1 px-3 border-2 cursor-pointer transition-all duration-200 min-w-[280px]",
                  isActive
                    ? "border-dark bg-accent-03 shadow-[0_4px_0_0_#1B1D28] text-dark"
                    : "text-accent-01 border-transparent hover:opacity-80"
                )}
              >
                {isActive ? (
                  data.name
                ) : (
                  <PixelTitleMobile
                    text={data.name}
                    className={cn(
                      "ty-h6",
                      isActive ? "text-dark" : "text-accent-01"
                    )}
                    color={"#1B1D28"}
                    drop_shadow={"3px"}
                  />
                )}
              </button>
            );
          }

          // External links
          return (
            <React.Fragment key={index}>
              <button
                onClick={() => {
                  setNav(false);
                  setIsDisclaimer(!isDisclaimer);
                }}
                className={cn(
                  jersey.className,
                  "ty-descriptions py-1 px-3 border-2 cursor-pointer transition-all duration-200 text-accent-01 border-transparent hover:opacity-80"
                )}
              >
                <PixelTitleMobile
                  text={"Disclaimer"}
                  className="ty-h6 text-accent-01"
                  color={"#1B1D28"}
                  drop_shadow={"3px"}
                />
              </button>

              <button
                onClick={() => {
                  setNav(false);
                  setIsReferral(!isReferral);
                }}
                className={cn(
                  jersey.className,
                  "ty-descriptions py-1 px-3 border-2 cursor-pointer transition-all duration-200 text-accent-01 border-transparent hover:opacity-80"
                )}
              >
                <PixelTitleMobile
                  text={"Referral"}
                  className="ty-h6 text-accent-01"
                  color={"#1B1D28"}
                  drop_shadow={"3px"}
                />
              </button>

              <a
                href={data.path}
                onClick={() => setNav(false)}
                className={cn(
                  jersey.className,
                  "ty-descriptions py-1 px-3 border-2 cursor-pointer transition-all duration-200",
                  pathname === data.path
                    ? "border-dark bg-accent-03 shadow-[0_4px_0_0_#1B1D28] text-dark"
                    : "text-accent-01 border-transparent hover:opacity-80"
                )}
              >
                {pathname === data.path ? (
                  data.name
                ) : (
                  <PixelTitleMobile
                    text={data.name}
                    className={cn(
                      "ty-h6",
                      pathname === data.path ? "text-dark" : "text-accent-01"
                    )}
                    color={"#1B1D28"}
                    drop_shadow={"3px"}
                  />
                )}
              </a>
            </React.Fragment>
          );
        })}

        <PixelButton
          label={"Start Game"}
          onClick={() => router.push("/game")}
          className="mt-[1rem]"
        />
      </div>

      {/* Top Navbar */}
      <div
        className="sticky top-0 flex justify-center items-center p-4 z-[9999999] ease-out duration-300 transition-all"
        style={{
          background: `linear-gradient(180deg,
            rgba(27,29,40,${0.8 * fadeProgress}) 0%,
            rgba(27,29,40,${0.8 * fadeProgress}) 40%,
            rgba(27,29,40,${0.6 * fadeProgress}) 40%,
            rgba(27,29,40,${0.6 * fadeProgress}) 75%,
            rgba(27,29,40,${0.3 * fadeProgress}) 75%,
            rgba(27,29,40,${0.3 * fadeProgress}) 90%,
            rgba(27,29,40,${0.2 * fadeProgress}) 90%,
            rgba(27,29,40,0) 100%)`,
          transition: "background 0.4s ease-in-out",
        }}
      >
        <div className="flex items-center justify-between w-full">
          <button
            onClick={() => handleScrollTo("home-section")}
            className="flex items-center justify-center max-w-[60px]"
          >
            <Image
              src={"/icon/duckdynasty.png"}
              alt={"duck dynasty"}
              height={48}
              width={72.427}
            />
          </button>

          {nav ? (
            <button onClick={() => setNav(!nav)}>
              <Image
                src={"/icon/cross.png"}
                alt={"cross"}
                height={79}
                width={81}
                className="z-[99] max-w-[40px]"
              />
            </button>
          ) : (
            <button
              onClick={() => setNav(!nav)}
              className="w-full max-w-[60px]"
            >
              <Image
                src={"/assets/landing-page/mobile/menu.png"}
                alt={"menu"}
                height={48}
                width={72.427}
                unoptimized
              />
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;

/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import HowItWorks from "./how-it-works";
import SampleScenario from "./sample-scenario";
interface IReferral {
  setReferral: any;
}

const ReferralSection = ({ setReferral }: IReferral) => {
  const [tab, setTab] = useState(1);

  const selection = [
    {
      name: "HOW IT WORKS",
      tab: 1,
    },
    {
      name: "SAMPLE SCENARIO",
      tab: 2,
    },
  ];

  return (
    <main className="z-[999999999] fixed top-0 left-0 w-full h-full overflow-y-auto bg-dark">
      <div className="flex justify-center items-center bg-[url('/assets/game/background/bg-referral.png')] bg-center bg-no-repeat bg-cover min-h-[255px] lg:min-h-[612px] relative">
        <Image
          src={"/assets/game/referral/referral.png"}
          alt={"disclaimer"}
          height={98}
          width={340.738}
          className="absolute -bottom-14"
        />
      </div>

      <div className="flex justify-center items-center bg-dark">
        <div className="flex flex-col justify-center items-center gap-4 p-16 w-full max-w-[1200px]">
          <p
            className={cn(
              jersey.className,
              "ty-descriptions lg:ty-h5 text-center"
            )}
          >
            <span className="text-accent-01/[0.72]">The </span>
            <span className="text-accent-01">
              Duck Dynasty Referral System{" "}
            </span>
            <span className="text-accent-01/[0.72]">
              {" "}
              rewards players for bringing new participants into the game. By
              sharing your{" "}
            </span>
            <span className="text-accent-01">SUI wallet address </span>
            <span className="text-accent-01/[0.72]">
              , you can earn a portion of the{" "}
            </span>
            <span className="text-accent-01">SHT minting cost </span>
            <span className="text-accent-01/[0.72]">
              whenever someone hatch an Egg Pack using your address.{" "}
            </span>
          </p>

          <div className="bg-[#08C7FB14] border-2 border-[#08C7FB] pt-4 px-4 pb-8 flex flex-col gap-4 items-start justify-start w-full">
            <div className="flex flex-wrap items-center gap-4">
              {selection.map((data, index) => {
                return (
                  <button
                    onClick={() => setTab(data.tab)}
                    key={index}
                    className={cn(
                      jersey.className,
                      "text-blue-03 ty-descriptions lg:ty-h5",
                      `${tab === data.tab ? "opacity-100" : "opacity-50"}`
                    )}
                  >
                    {data.name}
                  </button>
                );
              })}
            </div>
            {/* How It Works */}
            {tab === 1 && <HowItWorks />}
            {/* Sample Scenario */}
            {tab === 2 && <SampleScenario />}
          </div>

          <button
            onClick={() => {
              if (tab === 1) {
                setTab(2);
              }
              if (tab === 2) {
                setReferral(false);
              }
            }}
            className="hover:opacity-50 ease-out duration-200"
          >
            <Image
              src={"/assets/game/referral/continue.png"}
              alt={"continue"}
              height={64}
              width={126}
            />
          </button>
        </div>
      </div>
    </main>
  );
};

export default ReferralSection;

/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";

interface IDisclaimer {
  setDisclaimer: any;
}

const DisclaimerSection = ({ setDisclaimer }: IDisclaimer) => {
  return (
    <main className="z-[99999999999] fixed top-0 left-0 w-full h-full overflow-y-auto bg-dark">
      <div className="flex justify-center items-center bg-[url('/assets/game/background/bg-disclaimer.png')] bg-center bg-no-repeat bg-cover min-h-[255px] lg:min-h-[612px] relative">
        <Image
          src={"/assets/game/disclaimer/disclaimer.png"}
          alt={"disclaimer"}
          height={98}
          width={340.738}
          className="absolute -bottom-14 z-[999999]"
        />
      </div>

      <div className="relative flex justify-center items-center bg-dark">
        <div className="flex flex-col justify-center items-center gap-4 p-16 w-full max-w-[1200px]">
          <p
            className={cn(
              jersey.className,
              "ty-descriptions lg:ty-h5 text-center"
            )}
          >
            <span className="text-accent-01">Duck Dynasty: Quack to Earn </span>
            <span className="text-accent-01/[0.72]">
              {" "}
              is a decentralized, on-chain idle game created as an experimental
              art project. It is{" "}
            </span>
            <span className="text-accent-01">NOT A FINANCIAL PRODUCT</span>,
            <span className="text-accent-01/[0.72]">
              security, or investment vehicle. No guarantees are made regarding
              token value, earnings, or outcomes. All gameplay actions—hatching,
              nesting, and harvesting—carry inherent risk and should be
              approached with personal discretion.
            </span>
          </p>

          <p
            className={cn(
              jersey.className,
              "ty-descriptions lg:ty-h5 text-center"
            )}
          >
            <span className="text-accent-01/[0.72]">
              Participation in Duck Dynasty is intended
            </span>
            <span className="text-accent-01">
              {" "}
              purely for entertainment and artistic purposes
            </span>
            .
            <span className="text-accent-01/[0.72]">
              Any results, outcomes, or perceived gains are part of the
              experimental nature of the project and should
            </span>
            <span className="text-accent-01">
              {" "}
              not be attributed as promises or liabilities of the developers.
            </span>
          </p>

          <p
            className={cn(
              jersey.className,
              "ty-descriptions lg:ty-h5 text-center"
            )}
          >
            <span className="text-accent-01/[0.72]">
              All in-game content, including marketing materials and community
              posts, is designed to enhance the user experience and
            </span>

            <span className="text-accent-01">
              {" "}
              must not be interpreted as financial advice.
            </span>
          </p>

          <p
            className={cn(
              jersey.className,
              "ty-descriptions lg:ty-h5 text-center text-[#FFA413]"
            )}
          >
            Always do your own research (DYOR). Play responsibly. Quack wisely.
          </p>

          <button
            onClick={() => setDisclaimer(false)}
            className="hover:opacity-50 ease-out duration-200"
          >
            <Image
              src={"/assets/game/disclaimer/understand.png"}
              alt={"understand"}
              height={56}
              width={153}
            />
          </button>
        </div>
      </div>
    </main>
  );
};

export default DisclaimerSection;

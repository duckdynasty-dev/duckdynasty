"use client";
import NineSlicePanel from "@/components/game/nine-slice-panel";
import { useReferralStore } from "@/lib/store/referral-store";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import PixelTitle from "@/components/pixel-title";
import { cn } from "@/lib/utils";
import { jersey, opensans } from "@/public/fonts";
import { useCurrentAccount } from "@mysten/dapp-kit";
import { createSetReferrerTransaction } from "@/lib/contracts/transactions";
import { useTransaction } from "@/lib/hooks/useContract";
import { useCanSetReferrer } from "@/lib/hooks/useContractQuery";
import { useQueryClient } from "@tanstack/react-query";

const REFERRAL_DISMISSED_KEY = "duck_referral_dismissed";

const ReferralSection = () => {
  const { referralCode, setReferralCode } = useReferralStore((state) => state);
  const currentAccount = useCurrentAccount();
  const [isSettingReferrer, setIsSettingReferrer] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const { data: canSetReferrer } = useCanSetReferrer();
  const queryClient = useQueryClient();
  const {
    execute,
    isLoading: isHatching,
    // error: txError,
    // success,
  } = useTransaction();

  // Check localStorage on mount for dismiss state
  useEffect(() => {
    if (currentAccount?.address) {
      const dismissed = localStorage.getItem(
        `${REFERRAL_DISMISSED_KEY}_${currentAccount.address}`
      );
      setIsDismissed(dismissed === "true");
    }
  }, [currentAccount?.address]);

  // Don't render if user can't set a referrer (already has one or already purchased)
  // Also don't render if user has dismissed the popup
  if (canSetReferrer) {
    return null;
  }

  // Helper function to handle referral code changes
  const handleReferralCodeChange = (value: string) => {
    setReferralCode(value);
    // Save to localStorage for persistence
    if (value.trim()) {
      localStorage.setItem("duck_sui_referral_code", value);
    } else {
      localStorage.removeItem("duck_sui_referral_code");
    }
  };

  // Handle skip/dismiss - user doesn't want to set a referrer
  const handleSkip = () => {
    if (currentAccount?.address) {
      localStorage.setItem(
        `${REFERRAL_DISMISSED_KEY}_${currentAccount.address}`,
        "true"
      );
      setIsDismissed(!isDismissed);
    }
  };

  const handleSetReferrer = async () => {
    if (!currentAccount) {
      alert("Please connect your wallet");
      return;
    }

    if (!referralCode.trim()) {
      alert("Please enter a referrer address");
      return;
    }

    // Validate referral code format
    if (
      !referralCode.toLowerCase().startsWith("0x") ||
      referralCode.length !== 66
    ) {
      alert(
        "Invalid referral code format. Should be a Sui address (0x... 66 characters)"
      );
      return;
    }

    // Prevent self-referral
    if (referralCode.toLowerCase() === currentAccount.address.toLowerCase()) {
      alert("You cannot use your own address as a referral code!");
      return;
    }

    setIsSettingReferrer(true);
    try {
      const tx = createSetReferrerTransaction(referralCode);
      await execute(tx, {
        onSuccess: () => {
          setReferralCode("");
          // Invalidate the canSetReferrer query to refresh the check
          queryClient.invalidateQueries({ queryKey: ["canSetReferrer"] });
          // Also mark as dismissed in localStorage
          if (currentAccount?.address) {
            localStorage.setItem(
              `${REFERRAL_DISMISSED_KEY}_${currentAccount.address}`,
              "true"
            );
          }
        },
        onError: (error) => {
          alert(`Failed to set referrer: ${error}`);
        },
      });
    } catch (error) {
      console.error("Error setting referrer:", error);
      // alert("Error preparing transaction. Please try again.");
    } finally {
      setIsSettingReferrer(false);
    }
  };

  if (!isDismissed) return null;

  return (
    <div className="fixed flex justify-center items-center top-0 left-0 h-full w-full bg-[#000000]/[0.5] z-[9999999]">
      <div className="flex items-center justify-center max-w-[596px] relative">
        <NineSlicePanel
          corners={{
            bg1Image: "/hud/referral/bg1-ref.png",
            bg3Image: "/hud/referral/bg3-ref.png",
            bg7Image: "/hud/referral/bg7-ref.png",
            bg9Image: "/hud/referral/bg9-ref.png",
          }}
          edges={{
            bg2Image: "/hud/referral/bg2-ref.png",
            bg8Image: "/hud/referral/bg8-ref.png",
            bg4Image: "/hud/referral/bg4-ref.png",
            bg6Image: "/hud/referral/bg6-ref.png",
          }}
          className="min-w-[596px] min-h-[407px] relative px-16"
          bg5Image={"/hud/referral/bg5-ref.png"}
        >
          <div className="flex flex-col items-center justify-center gap-4 mt-[8.5rem]">
            <div className="flex flex-col items-center justify-center">
              <PixelTitle
                text={"Who Hatched You In?"}
                className={"text-accent-01 ty-h1 leading-[120%]"}
                color={"#1B1D28"}
              />

              <h2
                className={cn(
                  jersey.className,
                  "text-dark text-[25px] font-normal leading-[100%]"
                )}
              >
                Enter the wallet that referred you.
              </h2>

              <p
                className={cn(
                  opensans.className,
                  "ty-descriptions text-dark opacity-50"
                )}
              >
                No ref? Click Skip to continue.
              </p>
            </div>

            <input
              type="text"
              value={referralCode}
              onChange={(e) => handleReferralCodeChange(e.target.value)}
              className="border-2 border-[#515151] bg-[#1B1D28] shadow-[0_4px_0_0_#D7D7D7] w-full outline-none text-center text-white p-2"
            />

            {/* Skip button */}
            <button
              onClick={handleSkip}
              className={cn(
                jersey.className,
                "text-dark/60 hover:text-dark text-lg underline transition-colors cursor-pointer"
              )}
            >
              Skip
            </button>
          </div>
        </NineSlicePanel>

        <Image
          src={"/assets/game/egg-market/referral.png"}
          alt={""}
          height={256}
          width={306.243}
          unoptimized
          className="absolute -top-[6rem] z-[999]"
        />

        <button
          onClick={handleSetReferrer}
          disabled={isSettingReferrer || !referralCode.trim() || isHatching}
          className="absolute -bottom-2 z-[99] inline-flex items-center justify-center hover:opacity-80 ease-out duration-300 cursor-pointer"
        >
          {/* Inner container that adapts to text width */}
          <div className="relative flex items-center justify-center">
            {/* Left */}
            <Image
              src="/assets/game/connect-wallet/btn-connect-left.png"
              alt="left"
              height={40}
              width={18.7}
              className="flex-shrink-0"
            />

            {/* Center (scales to text width) */}
            <div className="relative h-[39.5px] px-6 flex items-center justify-center min-w-[300px]">
              <Image
                src="/assets/game/connect-wallet/btn-connect-center.png"
                alt="center"
                fill
                className="object-fill w-full h-full"
              />
              <h1
                className={cn(
                  jersey.className,
                  "ty-h6 text-[#302301] relative whitespace-nowrap z-10"
                )}
              >
                Submit
              </h1>
            </div>

            {/* Right */}
            <Image
              src="/assets/game/connect-wallet/btn-connect-right.png"
              alt="right"
              height={40}
              width={17.7}
              className="flex-shrink-0"
            />
          </div>
        </button>
      </div>
    </div>
  );
};

export default ReferralSection;

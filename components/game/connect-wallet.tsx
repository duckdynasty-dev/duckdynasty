"use client";

import React from "react";
import Image from "next/image";
import { cn, truncateAddress } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import {
  ConnectButton,
  useCurrentAccount,
  useDisconnectWallet,
} from "@mysten/dapp-kit";
import useSounds from "@/hooks/useSounds";

const ConnectWallet = () => {
  const account = useCurrentAccount();
  const { mutate: disconnect } = useDisconnectWallet(); // ✅ Proper disconnect hook

  const { hover, btnClick } = useSounds();

  const isConnected = !!account;

  return (
    <div className="flex items-center justify-start">
      {!isConnected ? (
        // ---------- CONNECT BUTTON ----------
        <ConnectButton
          onMouseEnter={hover}
          onMouseDown={btnClick}
          className="!p-0 !bg-transparent !border-0 !shadow-none"
          connectText={
            <div className="relative flex justify-center items-center hover:opacity-80 ease-out duration-300">
              <Image
                src="/assets/game/connect-wallet/btn-connect-left.png"
                alt="left"
                height={40}
                width={18}
              />
              <Image
                src="/assets/game/connect-wallet/btn-connect-center.png"
                alt="center"
                height={40}
                width={98.5}
                className="-ml-[1px]"
              />
              <Image
                src="/assets/game/connect-wallet/btn-connect-right.png"
                alt="right"
                height={40}
                width={17}
                className="-ml-[0.6px]"
              />
              <h1
                className={cn(
                  jersey.className,
                  "ty-h6 text-[#302301] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap"
                )}
              >
                Connect Wallet
              </h1>
            </div>
          }
        />
      ) : (
        // ---------- DISCONNECT BUTTON ----------
        <button
          onMouseEnter={hover}
          onMouseDown={btnClick}
          onClick={() => disconnect()}
          className="relative flex justify-center items-center hover:opacity-80 ease-out duration-300"
        >
          <Image
            src="/assets/game/connect-wallet/btn-left.png"
            alt="left"
            height={40}
            width={18}
          />
          <Image
            src="/assets/game/connect-wallet/btn-center.png"
            alt="center"
            height={40}
            width={89.5}
            className="-ml-[2px]"
          />
          <Image
            src="/assets/game/connect-wallet/btn-right.png"
            alt="right"
            height={40}
            width={17}
            className="-ml-[2px]"
          />
          <h1
            className={cn(
              jersey.className,
              "ty-h6 text-[#302301] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap"
            )}
          >
            {truncateAddress(account.address)}
          </h1>
        </button>
      )}
    </div>
  );
};

export default ConnectWallet;

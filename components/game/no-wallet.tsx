import React from "react";
import Image from "next/image";
import ConnectWallet from "./connect-wallet-v2";
import PixelTitle from "../pixel-title";

const NoWallet = () => {
  return (
    <div className="flex justify-center items-center min-h-[100dvh] bg-[url('/assets/game/background/no-wallet-bg.png')] bg-center bg-no-repeat bg-contain">
      <div className="flex flex-col gap-8 items-center justify-center max-w-[640px] grow">
        <Image
          src={"/assets/game/no-wallet/no-wallet.png"}
          alt={"no wallet"}
          height={512}
          width={512}
          unoptimized
          className="w-full max-w-[300px] md:max-w-[512px]"
        />
        <div className="flex flex-col justify-center items-center -mt-[4rem]">
          <PixelTitle
            text={"Feathered Access Pending"}
            className={"ty-h4 md:ty-h1 text-accent-01 leading-none text-center"}
            color={"#1b1d28"}
          />
          <PixelTitle
            text={"Silence here—add your wallet to quack on."}
            className={"text-accent-01 ty-h6 md:ty-h5 leading-none text-center"}
            color={"#1b1d28"}
          />
          <PixelTitle
            text={"Silence here—add your wallet to quack on."}
            className={
              "text-accent-01 ty-h5 leading-none opacity-0 text-center"
            }
            color={"#1b1d28"}
          />

          <ConnectWallet />
        </div>
      </div>
    </div>
  );
};

export default NoWallet;

import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import React from "react";

const HowItWorks = () => {
  return (
    <ol
      className={cn(
        jersey.className,
        "list-decimal pl-6 text-accent-01 ty-descriptions lg:ty-h5"
      )}
    >
      <li>
        <span>Provide a Referrer Wallet (Optional)</span>
        <ul className="list-disc pl-6 text-accent-01/[0.72]">
          <li>
            When Hatching an Egg Pack, players can enter a SUI wallet address to
            designate a referrer.
          </li>
        </ul>
      </li>

      <li>
        <span>Referral Rewards</span>
        <ul className="list-disc pl-6 text-accent-01/[0.72]">
          <li>
            The referrer earns 10% of the $SHT minting cost for every Duck
            minted using their wallet address.
          </li>
          <li>
            The remaining 90% of the $SHT minting cost is permanently burned,
            supporting the deflationary token model.
          </li>
        </ul>
      </li>

      <li>
        <span>
          No Referrer Provided (If a player does not provide a SUI wallet
          address during minting):
        </span>
        <ul className="list-disc pl-6 text-accent-01/[0.72]">
          <li>
            The 10% referral share is automatically redirected to the Duck
            Dynasty Treasury Wallet.
          </li>
        </ul>
      </li>
    </ol>
  );
};

export default HowItWorks;

"use client";
import React from "react";
import RewardsDashboard from "./rewards-dashboard";
import Dashboards from "@/views/game/rewards/dashboards/page";
import dynamic from "next/dynamic";

const NoWallet = dynamic(() => import("@/components/game/no-wallet"), {
  loading: () => <p>Loading...</p>,
});
import { useCurrentAccount } from "@mysten/dapp-kit";

const RewardsPage = () => {
  const account = useCurrentAccount();
  const isConnected = !!account;

  if (!isConnected) return <NoWallet />;
  return (
    <div className="flex justify-center items-center bg-[url('/assets/game/rewards/bg-rewards.png')] min-h-[100dvh] relative pt-[98px]">
      <div className="fixed top-0 left-0 h-full w-full bg-dark/[0.5] z-[1]"></div>
      <div className="flex flex-col gap-4 items-center justify-center max-w-[1312px] xl:px-0 px-4 w-full relative z-[2]">
        <RewardsDashboard />

        <Dashboards />
      </div>
    </div>
  );
};

export default RewardsPage;

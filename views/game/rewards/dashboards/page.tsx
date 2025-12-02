import React from "react";
import Leaderboard from "./leaderboard";
import RarityMix from "./rarity-mix";
import Activity from "./activity";
import MyRewards from "./my-rewards";

const Dashboards = () => {
  return (
    <div className="flex items-start gap-4 justify-center grow pb-8">
      <MyRewards />
      <Activity />
      <div className="flex flex-col gap-4 items-center justify-center grow">
        <RarityMix />
        <Leaderboard />
      </div>
    </div>
  );
};

export default Dashboards;

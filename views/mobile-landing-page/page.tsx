import React from "react";
import HeroSection from "./hero-section";
import WhatIsDuckDynasty from "./what-is-duck-dynasty";
import TheGamePlayLoop from "./the-game-play-loop";
import RaritiesAndRewards from "./rarities-and-rewards";
import BottomSection from "./bottom-section";
import Navbar from "./navbar";

const MobileLandingPage = () => {
  return (
    <main className="bg-gradient-to-b from-[#35a8dc]/90 to-[#1db9ec]/100 lg:hidden block">
      <Navbar />
      <HeroSection />
      <WhatIsDuckDynasty />
      <TheGamePlayLoop />
      <RaritiesAndRewards />
      <BottomSection />
    </main>
  );
};

export default MobileLandingPage;

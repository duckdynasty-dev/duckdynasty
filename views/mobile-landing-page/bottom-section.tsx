import React from "react";
import Tokenomics from "./tokenomics";
import JoinNow from "./join-now";
import ReadyToHatch from "./ready-to-hatch";
import Footer from "./footer";

const BottomSection = () => {
  return (
    <div className="flex justify-center items-center bg-[url('/assets/landing-page/mobile/bg-bottom.png')] bg-top bg-no-repeat bg-cover px-4 relative z-[9]">
      <div className="flex flex-col gap-8 items-center justify-center max-w-[400px]">
        <Tokenomics />
        <JoinNow />
        <ReadyToHatch />
        <Footer />
      </div>
    </div>
  );
};

export default BottomSection;

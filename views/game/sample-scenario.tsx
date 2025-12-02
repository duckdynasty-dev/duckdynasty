import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import React from "react";

const SampleScenario = () => {
  return (
    <ol
      className={cn(
        jersey.className,
        "pl-6 text-accent-01 ty-descriptions lg:ty-h5"
      )}
    >
      <li>
        <span>A player hatch a Golden Egg Pack for 25,000 SHT:</span>
        <ul className="list-disc pl-6 ">
          <li>
            <span className="text-accent-01">90% </span>
            <span className="text-accent-01/[0.72]">
              (22,500 SHT) is burned permanently.
            </span>
          </li>
          <li>
            <span className="text-accent-01">10% </span>
            <span className="text-accent-01/[0.72]">
              (2,500 SHT) goes to the referrer’s wallet.
            </span>
          </li>
          <li>
            <span className="text-accent-01/[0.72]">
              If no referrer is provided, the 2,500 SHT is
            </span>
            <span className="text-accent-01">
              {" "}
              sent to the Treasury Wallet.
            </span>
          </li>
        </ul>
      </li>
    </ol>
  );
};

export default SampleScenario;

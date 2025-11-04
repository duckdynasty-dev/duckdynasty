import { useState } from "react";
import { usePayNow } from "../store/pay-now";

const useHandleIncrement = () => {
  const [plusOneMap, setPlusOneMap] = useState<Record<string, number[]>>({});

  const {
    isShowBuy,
    setAmount,

    rarity,
    amount,
  } = usePayNow((store) => store);

  const handleIncrement = (tiers: string) => {
    if (!isShowBuy) return;

    // ✅ Only trigger increment + animation for the selected rarity
    if (rarity && tiers === rarity) {
      if (amount < 20) setAmount(amount + 1);

      const id = Date.now();

      // add to the correct card key
      setPlusOneMap((prev) => ({
        ...prev,
        [tiers]: [...(prev[tiers] || []), id],
      }));

      // remove after animation
      setTimeout(() => {
        setPlusOneMap((prev) => ({
          ...prev,
          [tiers]: (prev[tiers] || []).filter((x) => x !== id),
        }));
      }, 800);
    }
  };
  return {
    handleIncrement,
    plusOneMap,
  };
};

export default useHandleIncrement;

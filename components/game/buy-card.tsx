/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
// import TokenDetailsCard from "@/components/game/token-details-card";
import { cn } from "@/lib/utils";
import { usePayNow } from "@/lib/store/pay-now";
import { jersey } from "@/public/fonts";
import { useIncrementStore } from "@/lib/store/increment-store";

interface IBuyCard {
  image: string;
  rarity_tiers: "basic" | "rare" | "golden";
  height: number;
  width: number;
  // sht: string | number;
  // sui: number;
}

const BuyCard = ({
  image,
  rarity_tiers,
  height,
  width,
}: // sht,
// sui,
IBuyCard) => {
  const { rarity, setRarity, amount, setAmount, isShowBuy } = usePayNow(
    (s) => s
  );

  const isVisible = rarity == null || rarity === rarity_tiers;
  const sizerRef = useRef<HTMLSpanElement>(null);
  const [inputW, setInputW] = useState(32);
  const minInputW = 32; // px minimal width when empty
  const { handleIncrement: increment } = useIncrementStore();

  // ─────────────────────────────
  // Handlers
  // ─────────────────────────────

  const handleIncrement = (tiers: string) => {
    if (!isShowBuy) return;

    // ✅ Only trigger increment + animation for the selected rarity
    if (rarity && tiers === rarity) {
      increment(tiers);
      if (amount < 20) setAmount(amount + 1);
    }
  };

  const handleSetAmount = (raw: string) => {
    if (raw === "") {
      setAmount(0);
      return;
    }

    const regex = /^(?:[0-9]|1[0-9]|20)$/;
    if (!regex.test(raw)) return;

    const value = Number(raw);
    setAmount(value);
  };

  const decrementAmount = () => {
    if (amount > 1) setAmount(amount - 1);
  };

  // ─────────────────────────────
  // Dynamic input width sync
  // ─────────────────────────────

  useEffect(() => {
    const el = sizerRef.current;
    if (!el) return;

    el.textContent = String(amount ?? 0);
    const measured = Math.ceil(el.offsetWidth) + 2;
    setInputW(Math.max(measured, minInputW));
  }, [amount]);

  // ─────────────────────────────
  // Render
  // ─────────────────────────────

  return (
    <div className="flex flex-col items-center justify-center gap-2 min-w-[256px]">
      {isVisible && (
        <>
          {rarity == null ? (
            <button
              onClick={() =>
                setRarity((prev) =>
                  prev === rarity_tiers ? null : rarity_tiers
                )
              }
              className={cn(
                "ease-out duration-200 opacity-100 cursor-pointer hover:opacity-75"
              )}
              aria-pressed={rarity === rarity_tiers}
            >
              <Image
                priority
                loading="eager"
                src={image}
                alt={rarity_tiers}
                height={height}
                width={width}
                className="z-[99] relative"
                style={{ imageRendering: "pixelated" }}
              />
            </button>
          ) : (
            <div className="flex items-center gap-2">
              {/* Decrement */}
              <button onClick={decrementAmount}>
                <Image
                  priority
                  loading="eager"
                  src="/assets/game/egg-market/btn-minus.png"
                  alt="minus"
                  height={47}
                  width={47}
                  style={{ imageRendering: "pixelated" }}
                />
              </button>

              <div
                className="inline-flex items-stretch select-none relative"
                style={{ height }}
              >
                {/* Left Cap */}
                <Image
                  priority
                  loading="eager"
                  src="/assets/game/button-hud/btn-left.png"
                  alt=""
                  width={40}
                  height={height}
                  className="shrink-0 -mr-[0.9rem] z-[1]"
                  style={{ imageRendering: "pixelated" }}
                />

                {/* Center Field */}
                <div
                  className="grid place-items-center text-black z-[3] relative"
                  style={{
                    backgroundImage:
                      "url('/assets/game/button-hud/btn-center.png')",
                    backgroundRepeat: "repeat-x",
                    backgroundSize: `auto ${height}px`,
                    imageRendering: "pixelated",
                  }}
                >
                  <input
                    disabled
                    type="text"
                    value={amount || ""}
                    onChange={(e) => handleSetAmount(e.target.value)}
                    style={{ width: inputW }}
                    className={cn(
                      jersey.className,
                      "text-center leading-none ty-h3 text-dark bg-transparent outline-none"
                    )}
                  />
                </div>

                {/* Hidden sizer for measuring width */}
                <span
                  ref={sizerRef}
                  aria-hidden="true"
                  className={cn(
                    jersey.className,
                    "absolute top-0 left-0 invisible whitespace-pre leading-none ty-h3"
                  )}
                />

                {/* Right Cap */}
                <Image
                  priority
                  loading="eager"
                  src="/assets/game/button-hud/btn-right.png"
                  alt=""
                  width={40}
                  height={height}
                  className="shrink-0 -ml-[1rem] z-[1]"
                  style={{ imageRendering: "pixelated" }}
                />
              </div>

              {/* Increment */}
              <button
                onClick={() => handleIncrement(rarity)}
                className={cn("cursor-pointer")}
              >
                <Image
                  priority
                  loading="eager"
                  src="/assets/game/egg-market/btn-plus.png"
                  alt="plus"
                  height={47}
                  width={47}
                  style={{ imageRendering: "pixelated" }}
                />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default BuyCard;

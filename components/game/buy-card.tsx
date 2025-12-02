/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { usePayNow } from "@/lib/store/pay-now";
import { jersey } from "@/public/fonts";
import useSounds from "@/hooks/useSounds";

interface IBuyCard {
  image: string;
  rarity_tiers: "basic" | "rare" | "golden";
  height: number;
  width: number;
  handleIncrement: any;
  disabled: boolean;
  maxLimit: any;
}

const BuyCard = ({
  image,
  rarity_tiers,
  height,
  width,
  handleIncrement,
  disabled,
  maxLimit,
}: IBuyCard) => {
  const { rarity, amount, setAmount } = usePayNow((s) => s);

  const { hover, btnClick } = useSounds();

  const isVisible = rarity == null || rarity === rarity_tiers;

  const sizerRef = useRef<HTMLSpanElement>(null);
  const [inputW, setInputW] = useState(32);
  const minInputW = 32;

  const handleSetAmount = (raw: string) => {
    if (raw === "") {
      setAmount(0);
      return;
    }

    const regex = /^(?:[0-9]|1[0-9]|20)$/;
    if (!regex.test(raw)) return;

    setAmount(Number(raw));
  };

  const decrementAmount = () => {
    if (amount > 1) setAmount(amount - 1);
  };

  useEffect(() => {
    const el = sizerRef.current;
    if (!el) return;

    el.textContent = String(amount ?? 0);
    const measured = Math.ceil(el.offsetWidth) + 2;
    setInputW(Math.max(measured, minInputW));
  }, [amount]);

  return (
    <div className="flex flex-col items-center justify-center gap-2 md:min-w-[256px]">
      {isVisible && (
        <>
          {rarity == null ? (
            <button
              onMouseEnter={!disabled ? hover : undefined}
              onMouseDown={!disabled ? btnClick : undefined}
              disabled={disabled}
              onClick={handleIncrement}
              className={cn(
                "ease-out duration-200 w-full max-w-[120px] md:max-w-[200px]",
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "opacity-100 cursor-pointer hover:opacity-75"
              )}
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
            /* SECOND STAGE (Amount controls + + button) */
            <div className="flex items-center gap-2">
              {/* Decrement */}
              <button
                onMouseEnter={hover}
                onMouseDown={btnClick}
                disabled={amount <= 1}
                onClick={decrementAmount}
                className={cn(
                  amount <= 1
                    ? "cursor-not-allowed opacity-50"
                    : "cursor-pointer opacity-100"
                )}
              >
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

              {/* Amount Display */}
              <div
                className="inline-flex items-stretch select-none relative"
                style={{ height }}
              >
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

                <span
                  ref={sizerRef}
                  aria-hidden="true"
                  className={cn(
                    jersey.className,
                    "absolute top-0 left-0 invisible whitespace-pre leading-none ty-h3"
                  )}
                />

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

              {/* Increment (+) */}
              <button
                onMouseEnter={hover}
                onMouseDown={btnClick}
                disabled={maxLimit}
                onClick={handleIncrement}
                className={cn(
                  maxLimit
                    ? "cursor-not-allowed opacity-50"
                    : "cursor-pointer opacity-100"
                )}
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

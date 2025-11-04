"use client";

import { useEffect } from "react";
import { useTimerStore } from "@/lib/store/timer-store";
import Image from "next/image";

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs < 10 ? "0" : ""}${secs}s`;
};

export default function TimerBubble() {
  const { timeLeft, isRunning, quantity, startTimer, stopTimer, tick } =
    useTimerStore();

  // Run countdown
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => tick(), 1000);
    return () => clearInterval(interval);
  }, [isRunning, tick]);

  return (
    <div
      className={`relative w-[120px] h-[140px] rounded-[6px] border-[3px] border-black shadow-[4px_4px_0_0_#000] flex flex-col items-center justify-center pixelated transition-all duration-300 ${
        quantity === 1
          ? "bg-[#9AFF76]" // filled color when complete
          : "bg-[#FFFFFF] bg-opacity-80"
      }`}
    >
      {/* SHT icon */}
      <Image
        src="/assets/sht-potion.png"
        alt="SHT"
        width={60}
        height={60}
        className="mb-1"
      />

      {/* Quantity Bubble */}
      <div className="absolute top-[6px] right-[8px] bg-[#000] text-white text-[12px] font-bold rounded-full px-[6px]">
        {quantity}
      </div>

      {/* Timer */}
      {isRunning && (
        <p className="text-[#000] text-sm font-bold bg-[#fff] px-2 py-1 rounded-md mt-1">
          {formatTime(timeLeft)}
        </p>
      )}

      {/* Cancel Button */}
      {isRunning ? (
        <button
          onClick={stopTimer}
          className="bg-[#FF5C5C] text-white text-[12px] font-bold mt-2 px-3 py-[2px] rounded-sm border-2 border-black hover:brightness-110"
        >
          CANCEL
        </button>
      ) : (
        <button
          onClick={() => startTimer(1800)} // 30 min = 1800 seconds
          className="bg-[#FFC700] text-black text-[12px] font-bold mt-2 px-3 py-[2px] rounded-sm border-2 border-black hover:brightness-110"
        >
          START
        </button>
      )}
    </div>
  );
}

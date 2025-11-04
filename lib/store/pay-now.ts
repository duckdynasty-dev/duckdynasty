/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from "zustand";
// import { createJSONStorage, persist } from "zustand/middleware";
import type { SetStateAction } from "react";

// ─────────────────────────────
// Types
// ─────────────────────────────

export type RarityType = "basic" | "rare" | "golden" | null;

interface PayNowState {
  rarity: RarityType;
  amount: any;
  isShowBuy: boolean;
  isPayNow: boolean;
  isPlaying: boolean;
  isSuccess: boolean;
}

interface PayNowActions {
  setRarity: (next: SetStateAction<RarityType>) => void;
  setAmount: (amount: any) => void;
  setIsShowBuy: (isShowBuy: boolean) => void;
  setIsPayNow: (isPayNow: boolean) => void;
  setIsPlaying: (next: SetStateAction<boolean>) => void;
  setIsSuccess: (isSuccess: boolean) => void;
  reset: () => void;
}

// ─────────────────────────────
// Initial State
// ─────────────────────────────

const initialState: PayNowState = {
  rarity: null,
  amount: 1,
  isShowBuy: false,
  isPayNow: false,
  isPlaying: false,
  isSuccess: false,
};

// ─────────────────────────────
// Store
// ─────────────────────────────

export const usePayNow = create<PayNowState & PayNowActions>()(
  // persist(
  (set) => ({
    ...initialState,

    setRarity: (next) =>
      set((state) => ({
        rarity: typeof next === "function" ? next(state.rarity) : next,
      })),

    setAmount: (amount) => set({ amount }),

    setIsShowBuy: (isShowBuy) => set({ isShowBuy }),

    setIsPayNow: (isPayNow) => set({ isPayNow }),

    setIsPlaying: (next) =>
      set((state) => ({
        isPlaying: typeof next === "function" ? next(state.isPlaying) : next,
      })),

    setIsSuccess: (isSuccess) => set({ isSuccess }),

    reset: () => set({ ...initialState }),
  })
  //   {
  //     name: "pay-now-store",
  //     storage: createJSONStorage(() => localStorage),
  //   }
  // )
);

/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from "zustand";

interface ReferralState {
  referralCode: string;
  setReferralCode: (code: string) => void;
  resetReferralCode: () => void;
}

export const useReferralStore = create<ReferralState>((set) => ({
  referralCode: "",
  setReferralCode: (code) => set({ referralCode: code }),
  resetReferralCode: () =>
    set({
      referralCode: "",
    }),
}));

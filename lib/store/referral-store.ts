/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from "zustand";

interface ReferralState {
  referralCode: string;
  setReferralCode: (code: string) => void;
  resetReferralCode: () => void;
}

export const useReferralStore = create<ReferralState>((set) => ({
  referralCode:
    "0x485ff213625750ba67993ddcad53000dbb5c1275321b5a97cba167d6137bf7bf",
  setReferralCode: (code) => set({ referralCode: code }),
  resetReferralCode: () =>
    set({
      referralCode:
        "0x485ff213625750ba67993ddcad53000dbb5c1275321b5a97cba167d6137bf7bf",
    }),
}));

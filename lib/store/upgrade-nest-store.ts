import { create } from "zustand";

interface UpgradeNestStore {
  upgradeNest: boolean;
  setUpgradeNest: (value: boolean) => void;
}

export const useUpgradeNest = create<UpgradeNestStore>((set) => ({
  upgradeNest: false,
  setUpgradeNest: (value) => set({ upgradeNest: value }),
}));

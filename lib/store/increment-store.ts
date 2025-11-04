import { create } from "zustand";

type PlusOneMap = Record<string, number[]>;

interface IncrementState {
  plusOneMap: PlusOneMap;
  handleIncrement: (tier: string) => void;
  resetPlusOne: (tier: string) => void;
}

export const useIncrementStore = create<IncrementState>((set) => ({
  plusOneMap: {},

  handleIncrement: (tier) => {
    const id = Date.now() + Math.random();
    set((state) => ({
      plusOneMap: {
        ...state.plusOneMap,
        [tier]: [...(state.plusOneMap[tier] || []), id],
      },
    }));

    // remove the +1 after animation
    setTimeout(() => {
      set((state) => ({
        plusOneMap: {
          ...state.plusOneMap,
          [tier]: state.plusOneMap[tier]?.filter((v) => v !== id) || [],
        },
      }));
    }, 800);
  },

  resetPlusOne: (tier) =>
    set((state) => ({
      plusOneMap: { ...state.plusOneMap, [tier]: [] },
    })),
}));

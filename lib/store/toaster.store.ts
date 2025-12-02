// 📁 /lib/store/toaster.store.ts
import { create } from "zustand";

interface TextToasterState {
  textToaster: {
    status: string;
    text: string;
  };
  setTextToaster: (value: { status: string; text: string }) => void;
  resetTextToaster: () => void;
  showToaster: (value: { status: string; text: string }) => void;
}

let timer: NodeJS.Timeout | null = null; // keep timer outside the store for reliability

export const useToasterStore = create<TextToasterState>((set) => ({
  textToaster: { status: "", text: "" },

  setTextToaster: (value) => set({ textToaster: value }),

  resetTextToaster: () => {
    if (timer) clearTimeout(timer);
    set({ textToaster: { status: "", text: "" } });
  },

  showToaster: (value) => {
    // clear any previous countdown
    if (timer) clearTimeout(timer);

    // set new toaster message
    set({ textToaster: value });

    // start a new countdown
    timer = setTimeout(() => {
      set({ textToaster: { status: "", text: "" } });
      timer = null;
    }, 3000);
  },
}));

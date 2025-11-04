import { create } from "zustand";

interface TimerState {
  timeLeft: number; // in seconds
  isRunning: boolean;
  quantity: number;
  startTimer: (duration: number) => void;
  stopTimer: () => void;
  tick: () => void;
}

export const useTimerStore = create<TimerState>((set, get) => ({
  timeLeft: 0,
  isRunning: false,
  quantity: 0,

  startTimer: (duration) => {
    set({ timeLeft: duration, isRunning: true });
  },

  stopTimer: () => {
    set({ isRunning: false, timeLeft: 0 });
  },

  tick: () => {
    const { timeLeft } = get();
    if (timeLeft > 0) {
      set({ timeLeft: timeLeft - 1 });
    } else {
      set({ isRunning: false, quantity: 1 });
    }
  },
}));

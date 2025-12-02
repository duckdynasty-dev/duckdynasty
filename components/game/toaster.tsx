"use client";
import { useEffect } from "react";
import { useToasterStore } from "@/lib/store/toaster.store";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import PixelDescriptions from "../pixel-description";
const NineSlicePanel = dynamic(
  () => import("@/components/game/toaster-slice-panel"),
  {
    ssr: false,
  }
);

const Toaster = () => {
  const { textToaster, resetTextToaster } = useToasterStore((store) => store);

  const isVisible = textToaster.text !== "" && textToaster.status !== "";

  // 🕐 Auto-close after 3 seconds
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        resetTextToaster();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, resetTextToaster]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="toaster"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.3 }}
          className={`fixed -bottom-[2rem] md:bottom-0 md:right-0 z-[99999]`}
        >
          <NineSlicePanel
            corners={{
              bg1Image: "/hud/dark-blue/b1.png",
              bg3Image: "/hud/dark-blue/b3.png",
              bg7Image: "/hud/dark-blue/b7.png",
              bg9Image: "/hud/dark-blue/b9.png",
            }}
            edges={{
              bg2Image: "/hud/dark-blue/b2.png",
              bg4Image: "/hud/dark-blue/b4.png",
              bg6Image: "/hud/dark-blue/b6.png",
              bg8Image: "/hud/dark-blue/b8.png",
            }}
            bg5Image={"/hud/dark-blue/b5.png"}
            className="w-fit max-w-[320px] flex justify-center items-center relative"
          >
            <button
              onClick={resetTextToaster}
              className="flex justify-center items-center absolute -top-[22px] -right-[22px] bg-dark w-6 h-6 z-[99]"
            >
              <h1 className={cn(jersey.className, "ty-h6 text-accent-01")}>
                x
              </h1>
            </button>
            <div className="flex flex-col gap-2 items-start justify-start w-full">
              <div
                className="border-2 shadow-[0_4px_0_0_var(--dark,#1B1D28)] px-2"
                style={{
                  borderColor: "var(--dark, #1B1D28)",
                  background:
                    textToaster.status === "Error"
                      ? "var(--red-02, #E57F25)"
                      : "var(--green-02, #38A576)",
                }}
              >
                <PixelDescriptions
                  text={textToaster.status}
                  className={"text-accent-01 ty-h6 md:ty-h5"}
                  color={"#1B1D28"}
                />
              </div>
              <PixelDescriptions
                text={textToaster.text}
                className={"text-accent-01 ty-h6 md:ty-h5 leading-none"}
                color={"#1B1D28"}
              />
            </div>
          </NineSlicePanel>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toaster;

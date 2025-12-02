"use client";
import React from "react";
import Image from "next/image";
import PixelTitle from "@/components/pixel-title";
import { motion } from "framer-motion";

const JoinNow = () => {
  return (
    <div className="flex justify-center items-center py-16 lg:p-16">
      <div className="flex flex-col gap-16 items-center justify-center max-w-[734px] grow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          transition={{ delay: 0.2, duration: 0.3, type: "ease-in" }}
          whileInView={{ opacity: 1, y: 0 }}
          className="flex justify-center items-center"
        >
          <Image
            src={"/assets/landing-page/join-community/join-community.png"}
            alt={"join community"}
            height={425}
            width={734}
            className="w-full"
          />
        </motion.div>

        <div className="flex flex-col gap-8 items-center justify-center max-w-[626px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.4, duration: 0.3, type: "ease-in" }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex justify-center items-center"
          >
            <PixelTitle
              text={"Join our community of <br/> duck collectors and earners."}
              className={
                "ty-h1 text-accent-01 font-normal leading-[80%] text-center"
              }
              color={"#1b1d28"}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.6, duration: 0.3, type: "ease-in" }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex justify-center items-center"
          >
            <a href="https://x.com/DuckDynastySui" target="_blank">
              <Image
                src={"/assets/landing-page/join-community/join-now.png"}
                alt={"join now"}
                height={85.936}
                width={148}
                unoptimized
                draggable={false}
                className="w-full max-w-[148px]"
              />
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default JoinNow;

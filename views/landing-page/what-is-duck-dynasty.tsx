"use client";
import PixelDescriptions from "@/components/pixel-description";
import PixelTitle from "@/components/pixel-title";
import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const WhatIsDuckDynasty = () => {
  const smoothEase = [0.25, 0.1, 0.25, 1]; // natural cubic-bezier curve
  const step = 0.15; // consistent delay step between animations

  return (
    <div className="flex justify-center items-center min-h-[896px] py-8 relative z-[3]">
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-center max-w-[1200px] lg:px-0 px-4">
        {/* LEFT TEXT SECTION */}
        <div className="flex flex-col gap-8 items-start justify-start max-w-[589px]">
          <div className="flex flex-col gap-4 items-start justify-start">
            {/* 1️⃣ SUI's First */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: step * 1,
                duration: 0.5,
                ease: smoothEase,
              }}
              viewport={{ once: true, amount: 0.3 }}
              className="flex justify-center items-center"
            >
              <h6
                className={cn(
                  jersey.className,
                  "ty-h6 text-accent-01 flex justify-center items-center bg-dark px-4 py-1"
                )}
              >
                What Is Duck Dynasty?
              </h6>
            </motion.div>

            {/* 2️⃣ Title */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: step * 2,
                duration: 0.5,
                ease: smoothEase,
              }}
              viewport={{ once: true, amount: 0.3 }}
              className="flex justify-center items-center"
            >
              <PixelTitle
                text="A charming idle game powered by Web3."
                className="ty-h1 text-accent-01"
                color={"#1b1d28"}
              />
            </motion.div>
          </div>

          {/* 3️⃣ Description */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: step * 3,
              duration: 0.5,
              ease: smoothEase,
            }}
            viewport={{ once: true, amount: 0.3 }}
            className="flex justify-center items-center"
          >
            <PixelDescriptions
              text="Duck Dynasty is a casual browser-based Play-to-Earn game where players hatch collectible Duck NFTs, stake them to earn tokens, and upgrade their Nest to maximize rewards — all on the SUI Network."
              className="ty-h6 text-white"
              color={"#1b1d28"}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: step * 4,
              duration: 0.5,
              ease: smoothEase,
            }}
            viewport={{ once: true, amount: 0.3 }}
            className="flex justify-center items-center"
          >
            <a
              target="_blank"
              href="https://duck-dynasty.gitbook.io/duck-dynasty-quack-to-earn"
            >
              <Image
                src="/assets/landing-page/about/read-gitbook.png"
                alt="Duck Dynasty"
                height={62}
                width={177}
                className="w-full"
              />
            </a>
          </motion.div>
        </div>

        {/* 4️⃣ IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 25, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            delay: step * 4,
            duration: 0.6,
            ease: smoothEase,
          }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex justify-center items-center"
        >
          <Image
            src="/assets/landing-page/about/image-1.png"
            alt="Duck Dynasty placeholder"
            height={500}
            width={500}
            className="w-full"
            unoptimized
          />
        </motion.div>
      </div>
    </div>
  );
};

export default WhatIsDuckDynasty;

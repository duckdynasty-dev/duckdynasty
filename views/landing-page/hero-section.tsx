"use client";
import React from "react";
import Image from "next/image";
import { cn, nFormatter } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import PixelTitle from "@/components/pixel-title";
import PixelDescriptions from "@/components/pixel-description";
import { motion } from "framer-motion";

const HeroSection = () => {
  const duck_data = [
    { name: "Total $SHT Harvested", value: 0, isDollarSign: false },
    { name: "Total $SHT Burned", value: 0, isDollarSign: false },
    { name: "Circulating $SHT", value: 0, isDollarSign: false },
    { name: "Total $SUI TVL", value: 0, isDollarSign: true },
  ];

  const smoothEase = [0.25, 0.1, 0.25, 1]; // smoother than easeOut
  const step = 0.15; // consistent delay step for each animation

  return (
    <div className="relative flex justify-center items-center min-h-[896px] py-16 overflow-hidden z-[999]">
      <div className="flex flex-col gap-8 items-center justify-center max-w-[1400px] px-16">
        <div className="flex flex-col gap-4 items-center justify-center max-w-[658px]">
          {/* Header group */}
          <div className="flex flex-col justify-center items-center">
            {/* Animation #1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: step * 1,
                duration: 0.2,
                ease: smoothEase,
              }}
              viewport={{ once: true, amount: 0.2 }}
              className="flex justify-center items-center bg-dark py-1 px-2 lg:px-4 lg:py-1"
            >
              <h6
                className={cn(
                  jersey.className,
                  "ty-title lg:ty-h6 text-accent-01"
                )}
              >
                SUI’s First
              </h6>
            </motion.div>

            {/* Animation #2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: step * 2,
                duration: 0.2,
                ease: smoothEase,
              }}
              viewport={{ once: true, amount: 0.2 }}
              className="flex justify-center items-center"
            >
              <PixelTitle
                text="Quack to Earn"
                className="text-accent-01 font-normal leading-[80%] ty-h4 lg:text-[128px]"
                color={"#1b1d28"}
              />
            </motion.div>
          </div>

          {/* Animation #3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: step * 3,
              duration: 0.2,
              ease: smoothEase,
            }}
            viewport={{ once: true, amount: 0.2 }}
            className="flex justify-center items-center"
          >
            <PixelDescriptions
              text="Collect rare Ducks, stake them in Nests, and earn Sweet Hatch Tonic (SHT) in the ultimate casual Play-to-Earn idle game."
              className="ty-h5 text-accent-01 text-center leading-none"
              color={"#1b1d28"}
            />
          </motion.div>

          {/* Animation #4 (Grid items one by one) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 items-center justify-center gap-2">
            {duck_data.map((data, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: step * (4 + index),
                  duration: 0.2,
                  ease: smoothEase,
                }}
                viewport={{ once: true, amount: 0.2 }}
                className={cn(
                  "flex flex-col items-center justify-center p-2 min-w-[192px]"
                )}
              >
                <PixelTitle
                  text={nFormatter(data.value, 2)}
                  className="text-accent-01 ty-h2"
                  color={"#1b1d28"}
                />
                <p className={cn(jersey.className, "ty-h6 text-dark")}>
                  {data.name}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Animation #5 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: step * (4 + duck_data.length),
              duration: 0.2,
              ease: smoothEase,
            }}
            viewport={{ once: true, amount: 0.2 }}
            className="flex justify-center items-center relative z-[99]"
          >
            <a href="/game">
              <Image
                src="/assets/landing-page/hero-section/play-now.png"
                alt="Play now"
                height={86}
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

export default HeroSection;

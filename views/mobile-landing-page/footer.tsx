import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import React from "react";
import Image from "next/image";

const Footer = () => {
  const nav_right = [
    {
      name: "Gitbook",
      link: "https://duck-dynasty.gitbook.io/duck-dynasty-quack-to-earn",
    },
    {
      name: "Terms of Service",
      link: "https://duck-dynasty.gitbook.io/duck-dynasty-quack-to-earn/terms/terms-of-service-tos",
    },
    {
      name: "Privacy Policy",
      link: "https://duck-dynasty.gitbook.io/duck-dynasty-quack-to-earn/terms/privacy-policy",
    },
    { name: "Community Discord", link: "#" },
    { name: "Twitter / X", link: "https://x.com/DuckDynastySui" },
  ];

  return (
    <div className="flex justify-center items-center p-8">
      <div className="flex flex-col items-center justify-center max-w-[1312px] grow">
        <div className="flex flex-wrap gap-4 items-center justify-center p-4 max-w-[262px]">
          <Image
            src={"/icon/duckdynasty.png"}
            alt={"duck dynasty"}
            height={80}
            width={144.854}
            unoptimized
            className="w-full max-w-[144.854px]"
          />

          <p
            className={cn(
              jersey.className,
              "text-accent-01 text-base font-normal text-center"
            )}
          >
            © 2025 Duck Dynasty. All rights reserved. Built with love (and
            feathers) on Sui.
          </p>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-x-4">
          {nav_right.map((data, index) => {
            return (
              <a
                target="_blank"
                href={data.link}
                key={index}
                className={cn(
                  jersey.className,
                  "flex items-center gap-1 text-base text-accent-01 hover:opacity-100 opacity-50"
                )}
              >
                <h1>{data.name}</h1>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M11.6667 4.33331L4 12"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="square"
                  />
                  <path
                    d="M5.33203 4H11.9987V10.6667"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="square"
                  />
                </svg>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Footer;

import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import React from "react";

interface INestCard {
  title: string;
  className: string;
}

const NestCardText = ({ title, className }: INestCard) => {
  return (
    <div
      className={cn(
        className,
        "flex justify-center items-center p-2 border border-accent-01 bg-dark"
      )}
    >
      <h6 className={cn(jersey.className, "ty-h6 text-accent-01")}>{title}</h6>
    </div>
  );
};

export default NestCardText;

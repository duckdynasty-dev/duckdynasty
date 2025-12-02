import PixelTitle from "@/components/pixel-title";
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn, truncateAddress } from "@/lib/utils";
import Image from "next/image";

type Row = { address: string; amount: number; href?: string };

const DATA: Row[] = [
  { address: "0x1a2b3c4d5e6f7a8b9c0dabcd", amount: 1200 },
  { address: "0x9f8e7d6c5b4a3210abcd1234", amount: 2500 },
  { address: "0x0a1b2c3d4e5f6789abcd5678", amount: 3800 },
  { address: "0x5f4e3d2c1b0a9876abcdEfgh", amount: 1900 },
  { address: "0x2b3c4d5e6f708192abcdIjkl", amount: 4600 },
  { address: "0x8a9b0c1d2e3f4a5babcdMnop", amount: 2300 },
  { address: "0x7a6b5c4d3e2f1098abcdqrst", amount: 1450 },
  { address: "0x1111222233334444abcdUVWX", amount: 980 },
];

const Leaderboard = () => {
  return (
    <div className="relative flex flex-col items-center justify-center p-8 min-w-[704px] min-h-[377px] max-h-[377px] bg-[url('/assets/game/hud/leaderboard-hud.png')] bg-no-repeat">
      <Image
        src={"/assets/game/rewards/trophy.png"}
        alt={"trophy"}
        height={320}
        width={320}
        unoptimized
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 mix-blend-color-burn"
      />
      <PixelTitle
        text={"Leaderboard"}
        className="text-accent-01 ty-h2"
        color={"#1b1d28"}
      />

      {/* Scrollable area */}
      <div
        className={cn(
          "hud-scroll max-h-[255px] w-full overflow-y-auto pr-4 pt-2", // leave space for the scrollbar
          "scrollbar-gutter-stable"
        )}
      >
        <Table className="relative w-full">
          <TableHeader className="sticky top-0 z-10">
            <TableRow>
              <TableHead className="leading-[90%] text-dark text-[20px] max-w-[32px]">
                No.
              </TableHead>
              <TableHead className="leading-[90%] text-dark text-[20px]">
                Address
              </TableHead>
              <TableHead className="leading-[90%] text-dark text-[20px] text-right">
                $SHT Harvested
              </TableHead>
              <TableHead className="w-[44px]" />
            </TableRow>
          </TableHeader>

          <TableBody>
            {DATA.map((r, i) => (
              <TableRow
                key={i}
                className={cn(
                  "transition-colors",
                  "odd:bg-white/5 even:bg-white/10",
                  "hover:bg-white/15"
                )}
              >
                <TableCell className="leading-[90%] text-dark text-[20px] max-w-[32px]">
                  {i + 1}
                </TableCell>
                <TableCell className="leading-[90%] text-dark text-[20px]">
                  {truncateAddress(r.address)}
                </TableCell>
                <TableCell className="leading-[90%] text-dark text-[20px] text-right">
                  ${r.amount.toLocaleString()}
                </TableCell>
                <TableCell className="w-[44px]">
                  <a
                    href={r.href ?? "#"}
                    className="ml-auto flex size-7 items-center justify-center"
                    aria-label="Open"
                  >
                    <Image
                      src={"/assets/game/rewards/arrow-up-right.png"}
                      alt={"arrow-up-right"}
                      height={18}
                      width={18}
                    />
                  </a>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Leaderboard;

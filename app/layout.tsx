import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/providers/page";
import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import "@mysten/dapp-kit/dist/index.css";

export const metadata: Metadata = {
  title: "Duck Dynasty",
  description: "Duck Dynasty",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn(jersey.className)}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

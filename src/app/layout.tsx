import type { Metadata } from "next";
import "./globals.css";
import QueryProvider from "@/providers/QueryProvider";

import { patrickHand, luckiestGuy, permanentMarker } from "@/app/font";

export const metadata: Metadata = {
  title: "Pokemon Team Builder",
  description: "Pokemon Team Builder (Mobile-Only MVP)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`
          ${patrickHand.variable}
          ${luckiestGuy.variable}
          ${permanentMarker.variable}
          bg-neutral-100
          text-neutral-900
          antialiased
        `}
      >
        <QueryProvider>
          <div className="relative mx-auto min-h-screen max-w-md border-x border-neutral-200 bg-white shadow-2xl">
            {children}
          </div>
        </QueryProvider>
      </body>
    </html>
  );
}

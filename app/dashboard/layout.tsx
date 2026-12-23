"use client";

import {
  ChartLine,
  ArrowLeftRight,
  User,
  LayoutGrid,
  Menu,
  CreditCard,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

import { usePathname } from "next/navigation";
import { useState } from "react";

export default function RootLayout({ children }: LayoutProps<"/">) {
  const pathName = usePathname();

  const [isOpenNavigation, setIsOpenNavigation] = useState(false);

  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className={`min-h-full flex flex-col h-screen`}>
        <AnimatePresence>
          <motion.main
            key={pathName}
            initial={{ opacity: "50%" }}
            animate={{ opacity: "100%" }}
          >
            {/* Header -- Burger Menu & Profile Picture */}
            {pathName.startsWith("/dashboard/transactions/") === false && (
              <>
                <div className="w-full sticky flex justify-between px-5 items-center pt-6">
                  <Menu
                    className="text-accent1"
                    strokeWidth={2.5}
                    onClick={() => {
                      setIsOpenNavigation(true);
                    }}
                  />
                  <Image
                    src="/profilePicture.png"
                    alt="profile picture in right up corner"
                    width="50"
                    height="50"
                    className="hidden"
                  />
                </div>

                <div
                  onClick={() => {
                    setIsOpenNavigation(false);
                  }}
                  style={{
                    visibility: isOpenNavigation ? "visible" : "hidden",
                  }}
                  className="absolute w-screen h-screen z-100"
                >
                  {/* Navigation */}
                  <motion.div
                    key={isOpenNavigation ? "1" : "2"}
                    initial={{ x: "-150px" }}
                    animate={{ x: "0px" }}
                    transition={{
                      type: "tween",
                      duration: 0.15,
                      ease: "easeOut",
                    }}
                    className="flex flex-col gap-8 bg-secondary fixed bottom-0 left-0 top-0 pl-5 pt-10 pr-25 text-accent1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Link
                      href="/dashboard"
                      className="flex gap-2 items-center"
                      onClick={() => setIsOpenNavigation(false)}
                    >
                      <LayoutGrid width={24} height={24} />
                      <h1 className="text-sm font-semibold">DASHBOARD</h1>
                    </Link>
                    <Link
                      href="/dashboard/category-overview"
                      className="flex gap-2 items-center"
                      onClick={() => setIsOpenNavigation(false)}
                    >
                      <ChartLine width={24} height={24} />
                      <h1 className="text-sm font-semibold">ANALYTICS</h1>
                    </Link>
                    <Link
                      href="/dashboard/transactions"
                      className="flex gap-2 items-center"
                      onClick={() => setIsOpenNavigation(false)}
                    >
                      <ArrowLeftRight width={24} height={24} />
                      <h1 className="text-sm font-semibold">TRANSACTIONS</h1>
                    </Link>
                    <Link
                      href="/dashboard/profile"
                      className="flex items-center gap-2"
                      onClick={() => setIsOpenNavigation(false)}
                    >
                      <User width={24} height={24} />
                      <h1 className="text-sm font-semibold">PROFILE</h1>
                    </Link>
                    <Link
                      href="/dashboard/profile"
                      className="flex items-center gap-2"
                      onClick={() => setIsOpenNavigation(false)}
                    >
                      <CreditCard width={24} height={24} />
                      <h1 className="text-sm font-semibold">ACCOUNTS</h1>
                    </Link>
                  </motion.div>
                </div>
              </>
            )}
            {children}
          </motion.main>
        </AnimatePresence>
      </body>
    </html>
  );
}

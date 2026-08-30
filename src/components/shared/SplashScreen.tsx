"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface Props {
  onFinish: () => void;
}

export default function SplashScreen({ onFinish }: Props) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2000);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-pk-canvas text-slate-800 max-w-md mx-auto overflow-hidden select-none"
    >
      <div className="absolute w-72 h-72 bg-poke-yellow/10 rounded-full blur-[80px] pointer-events-none -z-10" />

      <motion.div
        initial={{ opacity: 0, scale: 0.7, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-[240px] flex items-center justify-center mb-6"
      >
        <Image
          src="/images/logoSplash.svg"
          alt="logoSplash"
          width={240}
          height={240}
          priority
          className="w-[240px] h-auto object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.08)]"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center justify-center text-center select-none"
      >
        <h1 className="font-luckiest text-2xl font-black tracking-wider uppercase text-poke-blue drop-shadow-[2px_2px_0_#FFCB05] leading-tight">
          Pokedex Builder
        </h1>

        <p className="font-marker text-xs text-slate-500 mt-1.5 font-medium tracking-wide leading-none">
          Welcome to Build Your Poke Roster
        </p>
      </motion.div>
    </motion.div>
  );
}

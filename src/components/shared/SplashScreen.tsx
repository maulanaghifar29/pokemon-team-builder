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
    }, 2400);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-pk-canvas from-white to-slate-100 text-slate-800 max-w-md mx-auto overflow-hidden select-none"
    > 
      <div className="absolute w-72 h-72 bg-poke-yellow/10 rounded-full blur-[80px] pointer-events-none -z-10" />

      <motion.div
        initial={{ opacity: 0, scale: 0.6, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-center"
      >
        <Image
          src="/images/logoSplash.svg"
          alt="logoSplash"
          width={240}
          height={240}
          priority
          className="drop-shadow-[0_10px_20px_rgba(0,0,0,0.08)] object-contain mb-6"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="mb-4"
      >
        <Image
          src="/icon/pokeball.svg"
          alt="pokeball"
          width={50}
          height={50}
          className="drop-shadow-sm"
        />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="font-luckiest text-2xl font-black tracking-wider uppercase text-center text-poke-blue drop-shadow-[2px_2px_0_#FFCB05]"
      >
        Pokedex Builder
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.5 }}
        className="font-marker text-xs text-slate-500 mt-1 font-medium tracking-wide text-center"
      >
        Welcome to Build Your Poke Roster
      </motion.p>
    </motion.div>
  );
}

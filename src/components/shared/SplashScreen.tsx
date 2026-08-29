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
    }, 1800);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-void-950 text-white max-w-md mx-auto overflow-hidden select-none"
    >
      <div className="absolute w-72 h-72 bg-void-900 rounded-full blur-3xl pointer-events-none -z-10" />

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
          className="drop-shadow-[0_10px_25px_rgba(0,0,0,0.6)] object-contain mb-6"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="mb-4"
      >
        <Image src="/icon/pokeball.svg" alt="pokeball" width={50} height={50} />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="font-luckiest text-2xl font-black tracking-wider uppercase text-center bg-poke-yellow bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(255,203,5,0.6)]"
      >
        Pokemon Team Builder
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.5 }}
        className="font-marker text-xs text-white mt-1 font-medium tracking-wide text-center"
      >
        Welcome to Build Your Poke Roster
      </motion.p>
    </motion.div>
  );
}

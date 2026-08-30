"use client";

import { motion } from "framer-motion";

interface Props {
  teamCount: number;
  onOpenModal: () => void;
}

export default function StickyFooter({ teamCount, onOpenModal }: Props) {
  const isFull = teamCount >= 6;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 pointer-events-none">
      <div className="max-w-md mx-auto p-4 pointer-events-auto">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onOpenModal}
          className="w-full bg-white/40 border-2 border-glass-border backdrop-blur-xl font-bold py-3.5 px-6 rounded-3xl shadow-xl  flex items-center justify-between"
        >
          <div className="font-patrick flex items-center gap-2">
            <span className="text-xl font-semibold tracking-wide">
              View Team & Stats
            </span>
          </div>

          <div className="font-patrick text-xs px-2.5 py-1 rounded-full font-bold bg-white/80 border-2 border-glass-border">
            {teamCount}/6 Slots
          </div>
        </motion.button>
      </div>
    </div>
  );
}

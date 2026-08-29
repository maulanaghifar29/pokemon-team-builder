"use client";

import { useState } from "react";
import Image from "next/image";

import { useTeamStore } from "@/store/useTeamStore";
// import AccordionSearch from "@/components/shared/AccordionFilter";
import { ChevronDown } from "@gravity-ui/icons";
import { motion } from "framer-motion";

export default function Header() {
  const { team } = useTeamStore();
  const [isOpen, setIsOpen] = useState<boolean>(false);
//   const [search, setSearch] = useState<string>("");

  return (
    <header className="fixed top-0 right-0 left-0 max-w-md mx-auto min-h-16 py-2 z-20 border-b bg-glass shadow-glass backdrop-blur-xl">
      <div className="flex items-center justify-between px-4">
        <div>
          <h1 className="font-luckiest text-md font-black tracking-tight text-poke-blue drop-shadow-[2px_2px_0_#FFCB05]">
            pokedex builder
          </h1>

          <p className="font-marker text-sm font-semibold text-poke-blue">
            Make Your Best Team!!
          </p>
        </div>

        <div className="flex gap-2">
          <div className="font-luckiest flex items-center gap-1.5 rounded-full border-2 border-poke-blue bg-poke-yellow/45 px-3 py-1">
            <div className="flex items-center">
              <Image
                src="/icon/pokeball.svg"
                alt="pokeball"
                width={30}
                height={30}
                className="drop-shadow-sm"
              />
            </div>

            <span className="text-lg font-bold text-poke-blue drop-shadow-[2px_2px_0_#FFCB05]">
              <motion.span
                key={team.length}
                initial={{ scale: 1 }}
                animate={{
                  scale: [1, 1.6, 1],
                }}
                transition={{
                  duration: 0.3,
                  ease: "backOut",
                }}
                className={`inline-block ${
                  team.length === 6 ? "text-poke-red" : "text-poke-blue"
                }`}
              >
                {team.length}
              </motion.span>
              /6
            </span>
          </div>

          {/* <div className="flex items-center">
            <button onClick={() => setIsOpen((open) => !open)}>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <ChevronDown className="text-poke-blue" />
              </motion.div>
            </button>
          </div> */}
        </div>
      </div>

      {/* <AccordionSearch
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        onSearch={setSearch}
      /> */}
    </header>
  );
}

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import SplashScreen from "@/components/shared/SplashScreen";
import Header from "@/components/shared/Header";
import PokemonList from "@/components/pokemon/PokemonList";
import StickyFooter from "@/components/shared/StickyFooter";
import TeamModal from "@/components/shared/TeamModal";
import { useTeamStore } from "@/store/useTeamStore";

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { team } = useTeamStore();

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isModalOpen]);

  return (
    <main className="pt-18 relative min-h-screen max-w-md mx-auto overflow-x-hidden bg-poke-yellow/15">
      <AnimatePresence mode="wait">
        {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      </AnimatePresence>

      <Header />
      <PokemonList />
      <StickyFooter
        teamCount={team.length}
        onOpenModal={() => setIsModalOpen(true)}
      />
      <TeamModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  );
}
